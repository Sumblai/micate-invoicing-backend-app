import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { DocumentFilter } from '../../interfaces/document-filter.interface.js';
import type { FiscalDocument } from '../../../domain/entities/fiscal-document.entity.js';
import {
  FISCAL_DOCUMENT_REPOSITORY,
  type FiscalDocumentRepository,
} from '../../../domain/repositories/fiscal-document.repository.js';

/** Use Case — listar documentos fiscais com filtros opcionais. */
@Injectable()
export class ListFiscalDocumentsUseCase
  implements UseCase<DocumentFilter, FiscalDocument[]>
{
  constructor(
    @Inject(FISCAL_DOCUMENT_REPOSITORY)
    private readonly documents: FiscalDocumentRepository,
    private readonly context: AuthenticationContext,
  ) {}

  execute(filter?: DocumentFilter): Promise<FiscalDocument[]> {
    const companyId = this.context.requireUser().companyId;
    return this.documents.findAll(companyId, filter);
  }
}

