import { Injectable } from '@nestjs/common';
import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import { Prisma } from '../../../../../generated/prisma/client.js';
import type { DocumentFilter } from '../../../application/interfaces/document-filter.interface.js';
import type { FiscalDocument } from '../../../domain/entities/fiscal-document.entity.js';
import type { FiscalSeries } from '../../../domain/entities/fiscal-series.entity.js';
import type {
  FiscalDocumentRepository,
  FiscalSeriesRepository,
} from '../../../domain/repositories/fiscal-document.repository.js';
import { FiscalDocumentPersistenceMapper } from '../mappers/fiscal-document.persistence.mapper.js';
import { FiscalSeriesPersistenceMapper } from '../mappers/fiscal-series.persistence.mapper.js';

const DOCUMENT_INCLUDE = {
  lines: { orderBy: { lineNumber: 'asc' } },
} as const;

/** Implementação Prisma do FiscalDocumentRepository. */
@Injectable()
export class FiscalDocumentRepositoryImpl implements FiscalDocumentRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string, companyId: string): Promise<FiscalDocument | null> {
    const row = await this.prisma.fiscalDocument.findFirst({
      where: { id, companyId },
      include: DOCUMENT_INCLUDE,
    });
    return row ? FiscalDocumentPersistenceMapper.toDomain(row) : null;
  }

  async findByDocumentNo(documentNo: string, companyId: string): Promise<FiscalDocument | null> {
    const row = await this.prisma.fiscalDocument.findFirst({
      where: { documentNo, companyId },
      include: DOCUMENT_INCLUDE,
    });
    return row ? FiscalDocumentPersistenceMapper.toDomain(row) : null;
  }

  async findLatestHash(companyId: string): Promise<string | null> {
    const row = await this.prisma.fiscalDocument.findFirst({
      where: { companyId },
      orderBy: { issuedAt: 'desc' },
      select: { hash: true },
    });
    return row?.hash ?? null;
  }

  async findByAgtStatus(
    status: string,
    limit: number,
  ): Promise<FiscalDocument[]> {
    const rows = await this.prisma.fiscalDocument.findMany({
      where: { agtStatus: status },
      include: DOCUMENT_INCLUDE,
      orderBy: { issuedAt: 'asc' },
      take: limit,
    });
    return rows.map((row) => FiscalDocumentPersistenceMapper.toDomain(row));
  }

  async findAll(companyId: string, filter?: DocumentFilter): Promise<FiscalDocument[]> {
    const rows = await this.prisma.fiscalDocument.findMany({
      where: {
        companyId,
        ...(filter?.documentType ? { documentType: filter.documentType } : {}),
        ...(filter?.agtStatus ? { agtStatus: filter.agtStatus } : {}),
        ...(filter?.saleId ? { saleId: filter.saleId } : {}),
        ...(filter?.fromDate || filter?.toDate
          ? {
              issuedAt: {
                ...(filter.fromDate ? { gte: filter.fromDate } : {}),
                ...(filter.toDate ? { lte: filter.toDate } : {}),
              },
            }
          : {}),
      },
      include: DOCUMENT_INCLUDE,
      orderBy: { issuedAt: 'desc' },
    });
    return rows.map((row) => FiscalDocumentPersistenceMapper.toDomain(row));
  }

  async save(document: FiscalDocument, ctx: TransactionContext): Promise<void> {
    const tx = ctx.handle as Prisma.TransactionClient;
    const state = document.state;

    const lineData = state.lines.map((line) => ({
      lineNumber: line.lineNumber,
      productCode: line.productCode,
      description: line.description,
      quantity: line.quantity,
      unitPrice: line.unitPrice,
      taxType: line.taxType,
      taxPercentage: line.taxPercentage,
      taxExemptionCode: line.taxExemptionCode,
      taxExemptionReason: line.taxExemptionReason,
      discountAmount: line.discountAmount,
      netAmount: line.netAmount,
      taxAmount: line.taxAmount,
    }));

    const data = {
      seriesId: state.seriesId,
      documentType: state.documentType,
      documentNo: state.documentNo.value,
      documentStatus: state.documentStatus,
      rejectedDocumentNo: state.rejectedDocumentNo,
      saleId: state.saleId,
      companyId: state.companyId,
      establishmentNumber: state.establishmentNumber,
      customerTaxID: state.customerTaxID,
      customerCountry: state.customerCountry,
      customerName: state.customerName,
      documentDate: state.documentDate,
      netTotal: state.netTotal,
      taxPayable: state.taxPayable,
      grossTotal: state.grossTotal,
      reason: state.reason,
      referenceDocumentNo: state.referenceDocumentNo,
      previousHash: state.previousHash,
      hash: state.hash,
      jwsDocumentSignature: state.jwsDocumentSignature,
      issuanceMode: state.issuanceMode,
      submissionUuid: state.submissionUuid,
      requestId: state.requestId,
      agtStatus: state.agtStatus,
      agtError: state.agtError,
      issuedAt: state.issuedAt,
      submittedAt: state.submittedAt,
      validatedAt: state.validatedAt,
    };

    const existing = await tx.fiscalDocument.findUnique({
      where: { id: document.id },
    });
    if (!existing) {
      await tx.fiscalDocument.create({
        data: { id: document.id, ...data, lines: { create: lineData } },
      });
      return;
    }
    await tx.fiscalDocument.update({ where: { id: document.id }, data });
  }
}

/** Implementação Prisma do FiscalSeriesRepository. */
@Injectable()
export class FiscalSeriesRepositoryImpl implements FiscalSeriesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<FiscalSeries | null> {
    const row = await this.prisma.fiscalSeries.findUnique({ where: { id } });
    return row ? FiscalSeriesPersistenceMapper.toDomain(row) : null;
  }

  async findActiveByType(
    companyId: string,
    documentType: string,
    contingency: boolean,
  ): Promise<FiscalSeries | null> {
    const row = await this.prisma.fiscalSeries.findFirst({
      where: {
        companyId,
        documentType,
        contingency,
        status: 'ACTIVE',
      },
      orderBy: { createdAt: 'asc' },
    });
    return row ? FiscalSeriesPersistenceMapper.toDomain(row) : null;
  }

  async findByCode(
    companyId: string,
    code: string,
  ): Promise<FiscalSeries | null> {
    const row = await this.prisma.fiscalSeries.findUnique({
      where: { companyId_code: { companyId, code } },
    });
    return row ? FiscalSeriesPersistenceMapper.toDomain(row) : null;
  }

  async findAll(companyId: string): Promise<FiscalSeries[]> {
    const rows = await this.prisma.fiscalSeries.findMany({
      where: { companyId },
      orderBy: { createdAt: 'desc' },
    });
    return rows.map((row) => FiscalSeriesPersistenceMapper.toDomain(row));
  }

  async save(series: FiscalSeries, ctx: TransactionContext): Promise<void> {
    const tx = ctx.handle as Prisma.TransactionClient;
    const state = series.state;
    const data = {
      companyId: state.companyId,
      establishmentNumber: state.establishmentNumber,
      seriesYear: state.seriesYear,
      documentType: state.documentType,
      code: state.code,
      contingency: state.contingency,
      status: state.status,
      nextNumber: state.nextNumber,
    };
    await tx.fiscalSeries.upsert({
      where: { id: series.id },
      create: { id: series.id, ...data, createdAt: state.createdAt },
      update: data,
    });
  }
}
