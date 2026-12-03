import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { type AgtGateway } from '../../interfaces/agt-gateway.interface.js';
import { type DocumentSigner } from '../../interfaces/generator-ports.interface.js';
import { type FiscalDocumentRepository } from '../../../domain/repositories/fiscal-document.repository.js';
export interface SubmitPendingResult {
    readonly submitted: number;
    readonly failed: number;
}
export declare class SubmitPendingDocumentsUseCase implements UseCase<void, SubmitPendingResult> {
    private readonly documents;
    private readonly signer;
    private readonly agt;
    private readonly unitOfWork;
    private readonly outbox;
    private readonly context;
    private readonly logger;
    constructor(documents: FiscalDocumentRepository, signer: DocumentSigner, agt: AgtGateway, unitOfWork: UnitOfWorkPort, outbox: OutboxPort, context: AuthenticationContext);
    execute(): Promise<SubmitPendingResult>;
}
