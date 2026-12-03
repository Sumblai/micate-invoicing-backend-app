import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable, Logger } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import {
  AGT_GATEWAY,
  type AgtGateway,
} from '../../interfaces/agt-gateway.interface.js';
import {
  DOCUMENT_SIGNER,
  type DocumentSigner,
} from '../../interfaces/generator-ports.interface.js';
import { AgtDocumentStatus } from '../../../domain/enums/document-type.enum.js';
import {
  FISCAL_DOCUMENT_REPOSITORY,
  type FiscalDocumentRepository,
} from '../../../domain/repositories/fiscal-document.repository.js';

export interface SubmitPendingResult {
  readonly submitted: number;
  readonly failed: number;
}

/**
 * Use Case — submeter documentos pendentes à AGT (registarFactura).
 * Chamado por um worker periódico e manualmente em contingência.
 * Lote ≤ 30 documentos por chamada (Anexo I do DE 683/25).
 */
@Injectable()
export class SubmitPendingDocumentsUseCase
  implements UseCase<void, SubmitPendingResult>
{
  private readonly logger = new Logger(SubmitPendingDocumentsUseCase.name);

  constructor(
    @Inject(FISCAL_DOCUMENT_REPOSITORY)
    private readonly documents: FiscalDocumentRepository,
    @Inject(DOCUMENT_SIGNER) private readonly signer: DocumentSigner,
    @Inject(AGT_GATEWAY) private readonly agt: AgtGateway,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(): Promise<SubmitPendingResult> {
    const pending = await this.documents.findByAgtStatus(
      AgtDocumentStatus.PENDING,
      30,
    );
    if (pending.length === 0) return { submitted: 0, failed: 0 };

    let submitted = 0;
    let failed = 0;

    for (const document of pending) {
      const state = document.state;
      try {
        const submissionUuid = randomUuid();
        const requestSignature = await this.signer.signRequest({
          taxRegistrationNumber: state.companyId,
          documentNo: state.documentNo.value,
        });

        const result = await this.agt.registerDocuments({
          schemaVersion: '1.2',
          submissionUuid,
          taxRegistrationNumber: state.companyId,
          submissionTimeStamp: new Date().toISOString(),
          jwsSignature: requestSignature,
          numberOfEntries: 1,
          documents: [
            {
              documentNo: state.documentNo.value,
              documentStatus: state.documentStatus,
              jwsDocumentSignature: state.jwsDocumentSignature,
              documentDate: state.documentDate.toISOString().slice(0, 10),
              documentType: state.documentType,
              customerTaxID: state.customerTaxID,
              customerCountry: state.customerCountry,
              companyName: state.customerName,
              documentTotals: {
                netTotal: state.netTotal.toFixed(2),
                taxPayable: state.taxPayable.toFixed(2),
                grossTotal: state.grossTotal.toFixed(2),
              },
            },
          ],
        });

        document.markSubmitted(submissionUuid, result.requestID);
        submitted += 1;
      } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        document.markSubmissionFailed(message);
        failed += 1;
        this.logger.warn(
          `Falha ao submeter ${state.documentNo.value}: ${message} — contingência`,
        );
      }
    }

    await this.unitOfWork.runInTransaction(async (ctx) => {
      for (const document of pending) {
        await this.documents.save(document, ctx);
        await this.outbox.record(document.pullDomainEvents(), ctx);
      }
    });

    return { submitted, failed };
  }
}

function randomUuid(): string {
  return globalThis.crypto.randomUUID();
}

