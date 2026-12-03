import type { UseCase } from '../../../../../core/application/use-case.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { type AgtGateway } from '../../interfaces/agt-gateway.interface.js';
import { type FiscalDocumentRepository } from '../../../domain/repositories/fiscal-document.repository.js';
export interface CheckDocumentStatusResult {
    readonly checked: number;
    readonly validated: number;
    readonly rejected: number;
    readonly pending: number;
}
export declare class CheckDocumentStatusUseCase implements UseCase<void, CheckDocumentStatusResult> {
    private readonly documents;
    private readonly agt;
    private readonly unitOfWork;
    private readonly outbox;
    private readonly logger;
    constructor(documents: FiscalDocumentRepository, agt: AgtGateway, unitOfWork: UnitOfWorkPort, outbox: OutboxPort);
    execute(): Promise<CheckDocumentStatusResult>;
}
