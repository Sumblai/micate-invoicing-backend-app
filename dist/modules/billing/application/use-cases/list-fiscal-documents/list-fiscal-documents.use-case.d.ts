import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { DocumentFilter } from '../../interfaces/document-filter.interface.js';
import type { FiscalDocument } from '../../../domain/entities/fiscal-document.entity.js';
import { type FiscalDocumentRepository } from '../../../domain/repositories/fiscal-document.repository.js';
export declare class ListFiscalDocumentsUseCase implements UseCase<DocumentFilter, FiscalDocument[]> {
    private readonly documents;
    private readonly context;
    constructor(documents: FiscalDocumentRepository, context: AuthenticationContext);
    execute(filter?: DocumentFilter): Promise<FiscalDocument[]>;
}
