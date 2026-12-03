import type { DomainEventMessage } from '../../../../core/application/ports/event-bus.port.js';
import { IssueDocumentUseCase } from '../../application/use-cases/issue-document/issue-document.use-case.js';
export declare class SaleInvoiceHandler {
    private readonly issueDocument;
    private readonly logger;
    constructor(issueDocument: IssueDocumentUseCase);
    onSaleRegistered(event: DomainEventMessage): void;
}
