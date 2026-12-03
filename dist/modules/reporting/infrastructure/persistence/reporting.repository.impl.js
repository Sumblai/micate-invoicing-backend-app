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
exports.ReportingRepositoryImpl = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../../../../core/infrastructure/persistence/prisma.service.js");
function round2(value) {
    return Math.round((value + Number.EPSILON) * 100) / 100;
}
let ReportingRepositoryImpl = class ReportingRepositoryImpl {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async salesDashboard(companyId, filter) {
        const where = this.completedWhere(companyId, filter);
        const [summary, byMethod] = await Promise.all([
            this.prisma.sale.aggregate({
                where,
                _sum: { total: true },
                _count: { _all: true },
            }),
            this.prisma.sale.groupBy({
                by: ['paymentMethod'],
                where,
                _sum: { total: true },
                _count: { _all: true },
            }),
        ]);
        const totalSales = round2(Number(summary._sum.total ?? 0));
        const saleCount = summary._count._all;
        return {
            totalSales,
            saleCount,
            averageTicket: saleCount > 0 ? round2(totalSales / saleCount) : 0,
            byPaymentMethod: byMethod.map((row) => ({
                method: row.paymentMethod,
                total: round2(Number(row._sum.total ?? 0)),
                count: row._count._all,
            })),
        };
    }
    async topProducts(companyId, filter, limit) {
        const rows = await this.prisma.saleLine.groupBy({
            by: ['productCode', 'description'],
            where: { sale: this.completedWhere(companyId, filter) },
            _sum: { quantity: true, lineTotal: true },
            orderBy: { _sum: { quantity: 'desc' } },
            take: limit,
        });
        return rows.map((row) => ({
            productCode: row.productCode,
            description: row.description,
            quantitySold: Number(row._sum.quantity ?? 0),
            totalAmount: round2(Number(row._sum.lineTotal ?? 0)),
        }));
    }
    async operatorPerformance(companyId, filter) {
        const rows = await this.prisma.sale.groupBy({
            by: ['operatorId'],
            where: this.completedWhere(companyId, filter),
            _sum: { total: true },
            _count: { _all: true },
        });
        return rows
            .map((row) => {
            const totalSales = round2(Number(row._sum.total ?? 0));
            return {
                operatorId: row.operatorId,
                saleCount: row._count._all,
                totalSales,
                averageTicket: round2(totalSales / row._count._all),
            };
        })
            .sort((a, b) => b.totalSales - a.totalSales);
    }
    async stockReport(companyId) {
        const [items, products] = await Promise.all([
            this.prisma.stockItem.findMany({ where: { companyId } }),
            this.prisma.product.findMany({ where: { companyId } }),
        ]);
        const productsById = new Map(products.map((p) => [p.id, p]));
        return items.map((item) => {
            const product = productsById.get(item.productId);
            const quantity = Number(item.quantity);
            const purchasePrice = Number(product?.purchasePrice ?? 0);
            return {
                productCode: product?.code ?? '',
                productName: product?.name ?? '',
                quantity,
                minQuantity: Number(item.minQuantity),
                purchasePrice,
                stockValue: round2(quantity * purchasePrice),
                belowMinimum: quantity <= Number(item.minQuantity),
            };
        });
    }
    async invoicingReport(companyId, filter) {
        const dateFilter = filter.fromDate || filter.toDate
            ? { gte: filter.fromDate, lte: filter.toDate }
            : undefined;
        const rows = await this.prisma.fiscalDocument.groupBy({
            by: ['documentType'],
            where: { companyId, ...(dateFilter ? { issuedAt: dateFilter } : {}) },
            _sum: { grossTotal: true, taxPayable: true },
            _count: { _all: true },
        });
        return rows.map((row) => ({
            documentType: row.documentType,
            count: row._count._all,
            grossTotal: round2(Number(row._sum.grossTotal ?? 0)),
            taxPayable: round2(Number(row._sum.taxPayable ?? 0)),
        }));
    }
    async salesExportRows(companyId, filter) {
        const rows = await this.prisma.sale.findMany({
            where: this.completedWhere(companyId, filter),
            orderBy: { createdAt: 'asc' },
        });
        return rows.map((row) => ({
            saleNumber: row.number,
            date: row.createdAt.toISOString().slice(0, 10),
            operatorId: row.operatorId,
            paymentMethod: row.paymentMethod,
            total: Number(row.total),
            status: row.status,
        }));
    }
    completedWhere(companyId, filter) {
        return {
            companyId,
            status: 'COMPLETED',
            ...(filter.fromDate || filter.toDate
                ? {
                    createdAt: {
                        ...(filter.fromDate ? { gte: filter.fromDate } : {}),
                        ...(filter.toDate ? { lte: filter.toDate } : {}),
                    },
                }
                : {}),
        };
    }
};
exports.ReportingRepositoryImpl = ReportingRepositoryImpl;
exports.ReportingRepositoryImpl = ReportingRepositoryImpl = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], ReportingRepositoryImpl);
//# sourceMappingURL=reporting.repository.impl.js.map