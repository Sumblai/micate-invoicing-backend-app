import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import type { DocumentFilter } from '../../../application/interfaces/document-filter.interface.js';
import type { FiscalDocument } from '../../../domain/entities/fiscal-document.entity.js';
import type { FiscalSeries } from '../../../domain/entities/fiscal-series.entity.js';
import type { FiscalDocumentRepository, FiscalSeriesRepository } from '../../../domain/repositories/fiscal-document.repository.js';
export declare class FiscalDocumentRepositoryImpl implements FiscalDocumentRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findById(id: string, companyId: string): Promise<FiscalDocument | null>;
    findByDocumentNo(documentNo: string, companyId: string): Promise<FiscalDocument | null>;
    findLatestHash(companyId: string): Promise<string | null>;
    findByAgtStatus(status: string, limit: number): Promise<FiscalDocument[]>;
    findAll(companyId: string, filter?: DocumentFilter): Promise<FiscalDocument[]>;
    save(document: FiscalDocument, ctx: TransactionContext): Promise<void>;
}
export declare class FiscalSeriesRepositoryImpl implements FiscalSeriesRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findById(id: string): Promise<FiscalSeries | null>;
    findActiveByType(companyId: string, documentType: string, contingency: boolean): Promise<FiscalSeries | null>;
    findByCode(companyId: string, code: string): Promise<FiscalSeries | null>;
    findAll(companyId: string): Promise<FiscalSeries[]>;
    save(series: FiscalSeries, ctx: TransactionContext): Promise<void>;
}
