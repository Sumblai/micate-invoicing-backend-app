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
exports.SaleRepositoryImpl = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../../../../../core/infrastructure/persistence/prisma.service.js");
const sale_persistence_mapper_js_1 = require("../mappers/sale.persistence.mapper.js");
const SALE_INCLUDE = {
    lines: { orderBy: { id: 'asc' } },
};
let SaleRepositoryImpl = class SaleRepositoryImpl {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findById(id, companyId) {
        const row = await this.prisma.sale.findFirst({
            where: { id, companyId },
            include: SALE_INCLUDE,
        });
        return row ? sale_persistence_mapper_js_1.SalePersistenceMapper.toDomain(row) : null;
    }
    async findByNumber(number, companyId) {
        const row = await this.prisma.sale.findFirst({
            where: { number, companyId },
            include: SALE_INCLUDE,
        });
        return row ? sale_persistence_mapper_js_1.SalePersistenceMapper.toDomain(row) : null;
    }
    async findAll(companyId, filter) {
        const rows = await this.prisma.sale.findMany({
            where: {
                companyId,
                ...(filter?.operatorId ? { operatorId: filter.operatorId } : {}),
                ...(filter?.fromDate || filter?.toDate
                    ? {
                        createdAt: {
                            ...(filter.fromDate ? { gte: filter.fromDate } : {}),
                            ...(filter.toDate ? { lte: filter.toDate } : {}),
                        },
                    }
                    : {}),
            },
            include: SALE_INCLUDE,
            orderBy: { createdAt: 'desc' },
        });
        return rows.map((row) => sale_persistence_mapper_js_1.SalePersistenceMapper.toDomain(row));
    }
    async save(sale, ctx) {
        const tx = ctx.handle;
        const state = sale.state;
        const lineData = state.lines.map((line) => ({
            productId: line.productId,
            productCode: line.productCode,
            description: line.description,
            quantity: line.quantity.value,
            unitPrice: line.unitPrice.value,
            discountPercentage: line.discountPercentage.value,
            lineTotal: line.lineTotal.value,
        }));
        const existing = await tx.sale.findUnique({ where: { id: sale.id } });
        if (!existing) {
            await tx.sale.create({
                data: {
                    id: sale.id,
                    companyId: state.companyId,
                    operatorId: state.operatorId,
                    customerId: state.customerId,
                    status: state.status,
                    subtotal: state.subtotal.value,
                    discountTotal: state.discountTotal.value,
                    total: state.total.value,
                    paymentMethod: state.paymentMethod,
                    amountPaid: state.amountPaid.value,
                    changeGiven: state.changeGiven.value,
                    createdAt: state.createdAt,
                    lines: { create: lineData },
                },
            });
            return;
        }
        await tx.sale.update({
            where: { id: sale.id },
            data: {
                status: state.status,
                subtotal: state.subtotal.value,
                discountTotal: state.discountTotal.value,
                total: state.total.value,
                paymentMethod: state.paymentMethod,
                amountPaid: state.amountPaid.value,
                changeGiven: state.changeGiven.value,
            },
        });
    }
};
exports.SaleRepositoryImpl = SaleRepositoryImpl;
exports.SaleRepositoryImpl = SaleRepositoryImpl = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], SaleRepositoryImpl);
//# sourceMappingURL=sale.repository.impl.js.map