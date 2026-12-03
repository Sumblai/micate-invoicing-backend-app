import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { FiscalDocument } from '../../../domain/entities/fiscal-document.entity.js';
import { DocumentType } from '../../../domain/enums/document-type.enum.js';
import { FiscalDocumentNotFoundException } from '../../../domain/exceptions/fiscal-document-not-found.exception.js';
import { InvalidFiscalDocumentException } from '../../../domain/exceptions/invalid-fiscal-document.exception.js';
import {
  FISCAL_DOCUMENT_REPOSITORY,
  type FiscalDocumentRepository,
} from '../../../domain/repositories/fiscal-document.repository.js';
import { IssueDocumentUseCase } from '../issue-document/issue-document.use-case.js';
import type { IssueCreditNoteInput } from './issue-credit-note.input.js';

/**
 * Use Case — emissão de nota de crédito (NC) para rectificação ou
 * anulação de factura (art. 8.º n.os 4–7 do DP 71/25).
 *
 * A NC tem de indicar o motivo, a expressão de anulação/rectificação e a
 * identificação do documento de referência — tudo no campo `reason` e em
 * `referenceDocumentNo`.
 */
@Injectable()
export class IssueCreditNoteUseCase
  implements UseCase<IssueCreditNoteInput, FiscalDocument>
{
  constructor(
    @Inject(FISCAL_DOCUMENT_REPOSITORY)
    private readonly documents: FiscalDocumentRepository,
    private readonly issueDocument: IssueDocumentUseCase,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: IssueCreditNoteInput): Promise<FiscalDocument> {
    const companyId = this.context.requireUser().companyId;
    const base = await this.documents.findByDocumentNo(input.baseDocumentNo, companyId);
    if (!base) {
      throw new FiscalDocumentNotFoundException(input.baseDocumentNo);
    }
    const baseState = base.state;
    if (baseState.documentType === DocumentType.CREDIT_NOTE) {
      throw new InvalidFiscalDocumentException(
        'Não é possível emitir nota de crédito sobre outra nota de crédito',
      );
    }
    if (!input.reason.trim()) {
      throw new InvalidFiscalDocumentException(
        'A nota de crédito exige motivo (anulação ou rectificação)',
      );
    }

    // Linhas do documento base revertidas (mesmos valores, sinal negativo
    // representado pela própria NC).
    return this.issueDocument.execute({
      documentType: DocumentType.CREDIT_NOTE,
      establishmentNumber: baseState.establishmentNumber,
      customer: {
        taxID: baseState.customerTaxID,
        country: baseState.customerCountry,
        name: baseState.customerName,
      },
      lines: baseState.lines.map((line) => ({
        productCode: line.productCode,
        description: line.description,
        quantity: line.quantity,
        unitPrice: line.unitPrice,
        discountAmount: line.discountAmount,
        taxPercentage: line.taxPercentage,
        taxExemptionCode: line.taxExemptionCode ?? undefined,
        taxExemptionReason: line.taxExemptionReason ?? undefined,
      })),
      reason: input.reason,
      referenceDocumentNo: baseState.documentNo.value,
      companyId,
    });
  }
}

