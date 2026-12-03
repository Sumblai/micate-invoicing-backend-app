import type { TransactionContext } from '../../../../core/application/ports/transaction-context.js';
import type { DocumentFilter } from '../../application/interfaces/document-filter.interface.js';
import type { FiscalDocument } from '../entities/fiscal-document.entity.js';
import type { FiscalSeries } from '../entities/fiscal-series.entity.js';

export const FISCAL_DOCUMENT_REPOSITORY = 'FISCAL_DOCUMENT_REPOSITORY';
export const FISCAL_SERIES_REPOSITORY = 'FISCAL_SERIES_REPOSITORY';

/** Porta do repositório de documentos fiscais (escopo por empresa). */
export interface FiscalDocumentRepository {
  findById(id: string, companyId: string): Promise<FiscalDocument | null>;
  findByDocumentNo(documentNo: string, companyId: string): Promise<FiscalDocument | null>;
  /** Último hash da cadeia de integridade (por empresa). */
  findLatestHash(companyId: string): Promise<string | null>;
  /** Global: o worker AGT processa os documentos de todos os tenants. */
  findByAgtStatus(status: string, limit: number): Promise<FiscalDocument[]>;
  findAll(companyId: string, filter?: DocumentFilter): Promise<FiscalDocument[]>;
  save(document: FiscalDocument, ctx: TransactionContext): Promise<void>;
}

/** Porta do repositório de séries fiscais. */
export interface FiscalSeriesRepository {
  findById(id: string): Promise<FiscalSeries | null>;
  findActiveByType(
    companyId: string,
    documentType: string,
    contingency: boolean,
  ): Promise<FiscalSeries | null>;
  findByCode(companyId: string, code: string): Promise<FiscalSeries | null>;
  findAll(companyId: string): Promise<FiscalSeries[]>;
  save(series: FiscalSeries, ctx: TransactionContext): Promise<void>;
}
