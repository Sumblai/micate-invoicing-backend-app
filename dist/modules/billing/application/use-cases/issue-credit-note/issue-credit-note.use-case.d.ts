import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { FiscalDocument } from '../../../domain/entities/fiscal-document.entity.js';
import { type FiscalDocumentRepository } from '../../../domain/repositories/fiscal-document.repository.js';
import { IssueDocumentUseCase } from '../issue-document/issue-document.use-case.js';
import type { IssueCreditNoteInput } from './issue-credit-note.input.js';
export declare class IssueCreditNoteUseCase implements UseCase<IssueCreditNoteInput, FiscalDocument> {
    private readonly documents;
    private readonly issueDocument;
    private readonly context;
    constructor(documents: FiscalDocumentRepository, issueDocument: IssueDocumentUseCase, context: AuthenticationContext);
    execute(input: IssueCreditNoteInput): Promise<FiscalDocument>;
}
