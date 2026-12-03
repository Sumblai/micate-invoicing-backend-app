import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { FiscalDocument } from '../../../domain/entities/fiscal-document.entity.js';
import { FiscalDocumentNotFoundException } from '../../../domain/exceptions/fiscal-document-not-found.exception.js';
import {
  FISCAL_DOCUMENT_REPOSITORY,
  type FiscalDocumentRepository,
} from '../../../domain/repositories/fiscal-document.repository.js';

/** Use Case — obter documento fiscal pelo id. */
@Injectable()
export class FindFiscalDocumentByIdUseCase
  implements UseCase<string, FiscalDocument>
{
  constructor(
    @Inject(FISCAL_DOCUMENT_REPOSITORY)
    private readonly documents: FiscalDocumentRepository,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(id: string): Promise<FiscalDocument> {
    const companyId = this.context.requireUser().companyId;
    const document = await this.documents.findById(id, companyId);
    if (!document) throw new FiscalDocumentNotFoundException(id);
    return document;
  }
}

