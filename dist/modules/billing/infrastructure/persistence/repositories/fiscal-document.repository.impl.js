"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FiscalSeriesRepositoryImpl = exports.FiscalDocumentRepositoryImpl = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../../../../../core/infrastructure/persistence/prisma.service.js");
const fiscal_document_persistence_mapper_js_1 = require("../mappers/fiscal-document.persistence.mapper.js");
const fiscal_series_persistence_mapper_js_1 = require("../mappers/fiscal-series.persistence.mapper.js");
const DOCUMENT_INCLUDE = {
    lines: { orderBy: { lineNumber: 'asc' } },
};
let FiscalDocumentRepositoryImpl = class FiscalDocumentRepositoryImpl {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findById(id, companyId) {
        const row = await this.prisma.fiscalDocument.findFirst({
            where: { id, companyId },
            include: DOCUMENT_INCLUDE,
        });
        return row ? fiscal_document_persistence_mapper_js_1.FiscalDocumentPersistenceMapper.toDomain(row) : null;
    }
    async findByDocumentNo(documentNo, companyId) {
        const row = await this.prisma.fiscalDocument.findFirst({
            where: { documentNo, companyId },
            include: DOCUMENT_INCLUDE,
        });
        return row ? fiscal_document_persistence_mapper_js_1.FiscalDocumentPersistenceMapper.toDomain(row) : null;
    }
    async findLatestHash(companyId) {
        const row = await this.prisma.fiscalDocument.findFirst({
            where: { companyId },
            orderBy: { issuedAt: 'desc' },
            select: { hash: true },
        });
        return row?.hash ?? null;
    }
    async findByAgtStatus(status, limit) {
        const rows = await this.prisma.fiscalDocument.findMany({
            where: { agtStatus: status },
            include: DOCUMENT_INCLUDE,
            orderBy: { issuedAt: 'asc' },
            take: limit,
        });
        return rows.map((row) => fiscal_document_persistence_mapper_js_1.FiscalDocumentPersistenceMapper.toDomain(row));
    }
    async findAll(companyId, filter) {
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
        return rows.map((row) => fiscal_document_persistence_mapper_js_1.FiscalDocumentPersistenceMapper.toDomain(row));
    }
    async save(document, ctx) {
        const tx = ctx.handle;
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
};
exports.FiscalDocumentRepositoryImpl = FiscalDocumentRepositoryImpl;
exports.FiscalDocumentRepositoryImpl = FiscalDocumentRepositoryImpl = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], FiscalDocumentRepositoryImpl);
let FiscalSeriesRepositoryImpl = class FiscalSeriesRepositoryImpl {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findById(id) {
        const row = await this.prisma.fiscalSeries.findUnique({ where: { id } });
        return row ? fiscal_series_persistence_mapper_js_1.FiscalSeriesPersistenceMapper.toDomain(row) : null;
    }
    async findActiveByType(companyId, documentType, contingency) {
        const row = await this.prisma.fiscalSeries.findFirst({
            where: {
                companyId,
                documentType,
                contingency,
                status: 'ACTIVE',
            },
            orderBy: { createdAt: 'asc' },
        });
        return row ? fiscal_series_persistence_mapper_js_1.FiscalSeriesPersistenceMapper.toDomain(row) : null;
    }
    async findByCode(companyId, code) {
        const row = await this.prisma.fiscalSeries.findUnique({
            where: { companyId_code: { companyId, code } },
        });
        return row ? fiscal_series_persistence_mapper_js_1.FiscalSeriesPersistenceMapper.toDomain(row) : null;
    }
    async findAll(companyId) {
        const rows = await this.prisma.fiscalSeries.findMany({
            where: { companyId },
            orderBy: { createdAt: 'desc' },
        });
        return rows.map((row) => fiscal_series_persistence_mapper_js_1.FiscalSeriesPersistenceMapper.toDomain(row));
    }
    async save(series, ctx) {
        const tx = ctx.handle;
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
};
exports.FiscalSeriesRepositoryImpl = FiscalSeriesRepositoryImpl;
exports.FiscalSeriesRepositoryImpl = FiscalSeriesRepositoryImpl = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], FiscalSeriesRepositoryImpl);
//# sourceMappingURL=fiscal-document.repository.impl.js.map