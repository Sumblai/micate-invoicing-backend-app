import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { FiscalDocument } from '../../../domain/entities/fiscal-document.entity.js';
import { type FiscalDocumentRepository } from '../../../domain/repositories/fiscal-document.repository.js';
export declare class FindFiscalDocumentByIdUseCase implements UseCase<string, FiscalDocument> {
    private readonly documents;
    private readonly context;
    constructor(documents: FiscalDocumentRepository, context: AuthenticationContext);
    execute(id: string): Promise<FiscalDocument>;
}
