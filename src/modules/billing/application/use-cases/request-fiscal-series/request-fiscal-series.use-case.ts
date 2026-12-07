import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable, Logger } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import { ID_GENERATOR_PORT } from '../../../../../core/application/ports/id-generator.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import { FindCompanyUseCase } from '../../../../company/application/use-cases/find-company/find-company.use-case.js';
import {
  AGT_GATEWAY,
  type AgtGateway,
} from '../../interfaces/agt-gateway.interface.js';
import { FiscalSeries } from '../../../domain/entities/fiscal-series.entity.js';
import {
  FISCAL_SERIES_REPOSITORY,
  type FiscalSeriesRepository,
} from '../../../domain/repositories/fiscal-document.repository.js';
import type { RequestFiscalSeriesInput } from './request-fiscal-series.input.js';

export interface RequestFiscalSeriesResult {
  readonly series: FiscalSeries;
  readonly fromAgt: boolean;
}

/**
 * Use Case — solicitar série de numeração à AGT (solicitarSerie —
 * DE 683/25 art. 4.º: as séries são geradas pela AGT).
 *
 * Fallback de desenvolvimento: sem comunicação com a AGT e fora de
 * produção, cria uma série local "DEV-<tipo><ano>-<sufixo da empresa>"
 * para permitir o desenvolvimento do motor fiscal. O sufixo torna o
 * código único entre empresas (o número do documento é único por
 * contribuinte, não globalmente).
 */
@Injectable()
export class RequestFiscalSeriesUseCase
  implements UseCase<RequestFiscalSeriesInput, RequestFiscalSeriesResult>
{
  private readonly logger = new Logger(RequestFiscalSeriesUseCase.name);

  constructor(
    @Inject(FISCAL_SERIES_REPOSITORY)
    private readonly series: FiscalSeriesRepository,
    @Inject(AGT_GATEWAY) private readonly agt: AgtGateway,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(ID_GENERATOR_PORT) private readonly ids: IdGeneratorPort,
    private readonly findCompany: FindCompanyUseCase,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(
    input: RequestFiscalSeriesInput,
  ): Promise<RequestFiscalSeriesResult> {
    const companyId = this.context.requireUser().companyId;
    const company = await this.findCompany.execute(companyId);
    const establishmentNumber = input.establishmentNumber ?? '1';
    const year = new Date().getFullYear();
    const contingency = input.contingency ?? false;

    // Idempotência: se já existe série activa para o tipo/contingência,
    // devolve-a em vez de duplicar (cliques repetidos, reentregas).
    const existing = await this.series.findActiveByType(
      companyId,
      input.documentType,
      contingency,
    );
    if (existing) {
      return { series: existing, fromAgt: false };
    }

    let code: string;
    let fromAgt = true;
    try {
      const result = await this.agt.requestSeries({
        taxRegistrationNumber: company.state.vatNumber.value,
        establishmentNumber,
        seriesYear: year,
        documentType: input.documentType,
        contingency,
      });
      code = result.seriesCode;
    } catch (error: unknown) {
      // Só propaga a falha em produção QUANDO há credenciais AGT (aí as
      // séries têm de ser oficiais). Sem credenciais, o modo de
      // desenvolvimento é a única opção possível — inclusive em produção,
      // durante a fase de homologação.
      const hasAgtCredentials = Boolean(
        process.env['AGT_USERNAME'] && process.env['AGT_PASSWORD'],
      );
      if (process.env['NODE_ENV'] === 'production' && hasAgtCredentials) {
        throw error;
      }
      fromAgt = false;
      // Sufixo da empresa: o código tem de ser único entre empresas —
      // o documentNo ("<tipo> <código>/<nº>") colide caso contrário.
      const suffix = companyId.replace(/-/g, '').slice(0, 8);
      code = `DEV-${input.documentType}${String(year).slice(-2)}-${suffix}`;
      this.logger.warn(
        `AGT indisponível — série de desenvolvimento criada: ${code}`,
      );
    }

    const series = FiscalSeries.create({
      id: this.ids.generate(),
      companyId: company.id,
      establishmentNumber,
      documentType: input.documentType,
      code,
      seriesYear: year,
      contingency: input.contingency ?? false,
    });

    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.series.save(series, ctx);
    });

    return { series, fromAgt };
  }
}

