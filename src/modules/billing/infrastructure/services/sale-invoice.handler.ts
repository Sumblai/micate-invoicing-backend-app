import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import type { DomainEventMessage } from '../../../../core/application/ports/event-bus.port.js';
import { IssueDocumentUseCase } from '../../application/use-cases/issue-document/issue-document.use-case.js';
import { DocumentType } from '../../domain/enums/document-type.enum.js';

/**
 * Handler orientado a eventos — emite o documento fiscal de cada venda.
 *
 * `SaleRegistered` → `IssueDocumentUseCase` (Factura/Recibo por omissão).
 * Idempotência: o documento fiscal guarda `saleId` único — reentregas do
 * outbox não duplicam facturas (violação única ignorada a jusante).
 */
@Injectable()
export class SaleInvoiceHandler {
  private readonly logger = new Logger(SaleInvoiceHandler.name);

  constructor(private readonly issueDocument: IssueDocumentUseCase) {}

  @OnEvent('SaleRegistered')
  onSaleRegistered(event: DomainEventMessage): void {
    void this.issueDocument
      .execute({
        companyId: (event.payload as { companyId: string }).companyId,
        documentType: DocumentType.INVOICE_RECEIPT,
        saleId: event.aggregateId,
      })
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : String(error);
        this.logger.error(
          `Falha ao emitir documento fiscal da venda ${event.aggregateId}: ${message}`,
        );
      });
  }
}
