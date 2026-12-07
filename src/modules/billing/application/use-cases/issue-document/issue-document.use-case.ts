import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { ClockPort } from '../../../../../core/application/ports/clock.port.js';
import { CLOCK_PORT } from '../../../../../core/application/ports/clock.port.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import { ID_GENERATOR_PORT } from '../../../../../core/application/ports/id-generator.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import { FindCompanyUseCase } from '../../../../company/application/use-cases/find-company/find-company.use-case.js';
import { FindSaleByIdUseCase } from '../../../../sales/application/use-cases/find-sale-by-id/find-sale-by-id.use-case.js';
import { SaleStatus } from '../../../../sales/domain/enums/payment-method.enum.js';
import { InvalidSaleException } from '../../../../sales/domain/exceptions/invalid-sale.exception.js';
import {
  AGT_GATEWAY,
  type AgtGateway,
} from '../../interfaces/agt-gateway.interface.js';
import type {
  DocumentLineInput,
} from '../../interfaces/document-filter.interface.js';
import {
  DOCUMENT_SIGNER,
  type DocumentSigner,
} from '../../interfaces/generator-ports.interface.js';
import { FiscalDocument } from '../../../domain/entities/fiscal-document.entity.js';
import { FiscalSeries } from '../../../domain/entities/fiscal-series.entity.js';
import { IssuanceMode } from '../../../domain/enums/document-type.enum.js';
import { AgtCommunicationBlockedException } from '../../../domain/exceptions/agt-communication-blocked.exception.js';
import { FiscalSeriesNotFoundException } from '../../../domain/exceptions/fiscal-series-not-found.exception.js';
import { InvalidFiscalDocumentException } from '../../../domain/exceptions/invalid-fiscal-document.exception.js';
import {
  FISCAL_DOCUMENT_REPOSITORY,
  FISCAL_SERIES_REPOSITORY,
  type FiscalDocumentRepository,
  type FiscalSeriesRepository,
} from '../../../domain/repositories/fiscal-document.repository.js';
import { DocumentHashService } from '../../../domain/services/document-hash.service.js';
import {
  TaxCalculatorService,
  type TaxLineInput,
} from '../../../domain/services/tax-calculator.domain.service.js';
import type { IssueDocumentInput } from './issue-document.input.js';

const BATCH_CONTINGENCY_WINDOW_MS = 60 * 24 * 60 * 60 * 1000; // 60 dias (art. 17.º)

/**
 * Use Case — emissão de documento fiscal electrónico (motor de facturação).
 *
 * Fluxo (DP 71/25 + DE 683/25):
 * 1. Resolve empresa, adquirente e linhas (venda do POS ou entrada directa);
 * 2. Calcula impostos (IVA incluído no preço de retalho; isenções com
 *    código + norma legal);
 * 3. Aloca número sequencial da série AGT (sem saltos, sem zeros à esquerda);
 * 4. Assina o documento (JWS RS256, chave do emissor);
 * 5. Encadeia o hash (integridade — cadeia imutável);
 * 6. Persiste documento + série + eventos na MESMA transacção (outbox);
 * 7. Bloqueia emissão após 60 dias sem comunicação com a AGT.
 */
@Injectable()
export class IssueDocumentUseCase
  implements UseCase<IssueDocumentInput, FiscalDocument>
{
  constructor(
    @Inject(FISCAL_DOCUMENT_REPOSITORY)
    private readonly documents: FiscalDocumentRepository,
    @Inject(FISCAL_SERIES_REPOSITORY)
    private readonly series: FiscalSeriesRepository,
    @Inject(DOCUMENT_SIGNER) private readonly signer: DocumentSigner,
    @Inject(AGT_GATEWAY) private readonly agt: AgtGateway,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
    @Inject(ID_GENERATOR_PORT) private readonly ids: IdGeneratorPort,
    @Inject(CLOCK_PORT) private readonly clock: ClockPort,
    private readonly context: AuthenticationContext,
    private readonly taxCalculator: TaxCalculatorService,
    private readonly documentHash: DocumentHashService,
    private readonly findCompany: FindCompanyUseCase,
    private readonly findSaleById: FindSaleByIdUseCase,
  ) {}

  async execute(input: IssueDocumentInput): Promise<FiscalDocument> {
    this.ensureAgtNotBlocked();

    const companyId =
      input.companyId ?? this.context.requireUser().companyId;
    const company = await this.findCompany.execute(companyId);
    const documentType = input.documentType;

    // 1. Linhas e adquirente (venda do POS ou entrada directa)
    let lines: DocumentLineInput[];
    let saleId: string | null = null;
    let customerTaxID = input.customer?.taxID ?? '999999999';
    let customerCountry = input.customer?.country ?? 'AO';
    let customerName = input.customer?.name ?? 'Consumidor Final';

    if (input.saleId) {
      const sale = await this.findSaleById.execute({
        id: input.saleId,
        companyId,
      });
      if (sale.state.status === SaleStatus.CANCELLED) {
        throw new InvalidSaleException('Não é possível emitir sobre uma venda cancelada');
      }
      saleId = sale.id;
      lines = sale.state.lines.map((line) => ({
        productCode: line.productCode,
        description: line.description,
        quantity: line.quantity.value,
        unitPrice: line.unitPrice.value,
        discountAmount: round2(
          line.unitPrice.value *
            line.quantity.value *
            (line.discountPercentage.value / 100),
        ),
      }));
    } else {
      if (!input.lines || input.lines.length === 0) {
        throw new InvalidFiscalDocumentException(
          'O documento tem de ter pelo menos uma linha',
        );
      }
      lines = input.lines;
    }

    // 2. Impostos e totais
    const taxLines: TaxLineInput[] = lines.map((line) => ({
      quantity: line.quantity,
      unitPrice: line.unitPrice,
      discountAmount: line.discountAmount,
      taxPercentage: line.taxPercentage,
      taxExemptionCode: line.taxExemptionCode,
      taxExemptionReason: line.taxExemptionReason,
    }));
    const totals = this.taxCalculator.calculate(taxLines);

    // 3–6. Número sequencial, assinatura e persistência. Sob concorrência
    // (facturação automática × emissão manual) dois documentos podem tentar
    // alocar o mesmo número da série: a restrição única protege e realocamos
    // o número — sem saltos, porque o vencedor consome o N em disputa.
    const establishmentNumber = input.establishmentNumber ?? '1';
    let document: FiscalDocument;
    for (let attempt = 1; ; attempt++) {
      let fiscalSeries = await this.series.findActiveByType(
        company.id,
        documentType,
        false,
      );
      if (!fiscalSeries) {
        // Fallback de desenvolvimento: sem credenciais AGT, cria a série DEV
        // automaticamente — toda a venda gera factura mesmo sem série pedida.
        // Com credenciais AGT em produção, a série tem de ser oficial.
        const hasAgtCredentials = Boolean(
          process.env['AGT_USERNAME'] && process.env['AGT_PASSWORD'],
        );
        if (process.env['NODE_ENV'] === 'production' && hasAgtCredentials) {
          throw new FiscalSeriesNotFoundException(documentType);
        }
        const suffix = companyId.replace(/-/g, '').slice(0, 8);
        const code = `DEV-${documentType}${String(
          this.clock.now().getFullYear(),
        ).slice(-2)}-${suffix}`;
        fiscalSeries = FiscalSeries.create({
          id: this.ids.generate(),
          companyId: company.id,
          establishmentNumber,
          documentType,
          code,
        });
      }
      const { documentNo } = fiscalSeries.allocateDocumentNo();

      // 4. Assinatura JWS (chave do emissor) sobre os campos canónicos
      const documentDate = this.clock.now();
      const signature = await this.signer.signDocument({
        documentNo: documentNo.value,
        taxRegistrationNumber: company.state.vatNumber.value,
        documentType,
        documentDate: documentDate.toISOString().slice(0, 10),
        customerTaxID,
        customerCountry,
        companyName: customerName,
        documentTotals: {
          taxPayable: totals.taxPayable.toFixed(2),
          netTotal: totals.netTotal.toFixed(2),
          grossTotal: totals.grossTotal.toFixed(2),
        },
      });

      // 5. Encadeamento de hash (integridade)
      const previousHash = await this.documents.findLatestHash(companyId);
      const hash = this.documentHash.compute(
        {
          documentNo: documentNo.value,
          taxRegistrationNumber: company.state.vatNumber.value,
          documentType,
          documentDate: documentDate.toISOString(),
          customerTaxID,
          customerCountry,
          companyName: customerName,
          netTotal: totals.netTotal,
          taxPayable: totals.taxPayable,
          grossTotal: totals.grossTotal,
        },
        previousHash,
      );

      // 6. Agregado + persistência transaccional com outbox
      document = FiscalDocument.issue({
        id: this.ids.generate(),
        seriesId: fiscalSeries.id,
        documentType,
        documentNo,
        saleId,
        companyId: company.id,
        establishmentNumber,
        customerTaxID,
        customerCountry,
        customerName,
        documentDate,
        lines: totals.lines.map((line, index) => ({
          lineNumber: index + 1,
          productCode: lines[index].productCode,
          description: lines[index].description,
          quantity: line.quantity,
          unitPrice: line.unitPrice,
          taxType: 'IVA',
          taxPercentage: line.taxPercentage,
          taxExemptionCode: line.taxExemptionCode,
          taxExemptionReason: line.taxExemptionReason,
          discountAmount: line.discountAmount,
          netAmount: line.netAmount,
          taxAmount: line.taxAmount,
        })),
        netTotal: totals.netTotal,
        taxPayable: totals.taxPayable,
        grossTotal: totals.grossTotal,
        reason: input.reason ?? null,
        referenceDocumentNo: input.referenceDocumentNo ?? null,
        previousHash,
        hash,
        jwsDocumentSignature: signature,
        issuanceMode: IssuanceMode.NORMAL,
      });

      try {
        await this.unitOfWork.runInTransaction(async (ctx) => {
          // A série primeiro: quando é criada nesta emissão (fallback DEV),
          // o documento depende dela via FK fiscal_documents_series_id_fkey.
          await this.series.save(fiscalSeries, ctx);
          await this.documents.save(document, ctx);
          await this.outbox.record(document.pullDomainEvents(), ctx);
        });
        break;
      } catch (error: unknown) {
        if (attempt < 3 && isDocumentNoConflict(error)) continue;
        throw error;
      }
    }

    return document;
  }

  /** Art. 17.º n.º 5 do DP 71/25: bloqueio após 60 dias sem comunicação. */
  private ensureAgtNotBlocked(): void {
    const last = this.agt.lastSuccessfulContact();
    if (!last) return; // nunca contactou — permitir (modo contingência)
    if (this.clock.now().getTime() - last.getTime() > BATCH_CONTINGENCY_WINDOW_MS) {
      throw new AgtCommunicationBlockedException();
    }
  }
}

function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Colisões de unicidade na emissão (corridas na alocação de números ou na
 * criação da série DEV) — o retry realoca/reencontra sem saltos.
 */
function isDocumentNoConflict(error: unknown): boolean {
  const candidate = error as { code?: string; meta?: { constraint?: string } };
  if (candidate?.code !== 'P2002') return false;
  const constraint = candidate?.meta?.constraint ?? '';
  return constraint.includes('document_no') || constraint.includes('fiscal_series');
}

