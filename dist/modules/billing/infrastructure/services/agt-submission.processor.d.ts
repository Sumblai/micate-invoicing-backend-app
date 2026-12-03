import { CheckDocumentStatusUseCase } from '../../application/use-cases/check-document-status/check-document-status.use-case.js';
import { SubmitPendingDocumentsUseCase } from '../../application/use-cases/submit-pending-documents/submit-pending-documents.use-case.js';
export declare class AgtSubmissionProcessor {
    private readonly submitPending;
    private readonly checkStatus;
    private readonly logger;
    private processing;
    constructor(submitPending: SubmitPendingDocumentsUseCase, checkStatus: CheckDocumentStatusUseCase);
    process(): Promise<void>;
}
