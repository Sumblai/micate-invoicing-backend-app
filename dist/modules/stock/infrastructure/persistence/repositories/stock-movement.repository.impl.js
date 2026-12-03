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
exports.StockMovementRepositoryImpl = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../../../../../core/infrastructure/persistence/prisma.service.js");
const stock_movement_persistence_mapper_js_1 = require("../mappers/stock-movement.persistence.mapper.js");
let StockMovementRepositoryImpl = class StockMovementRepositoryImpl {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async save(movement, ctx) {
        const tx = ctx.handle;
        const state = movement.state;
        try {
            await tx.stockMovement.create({
                data: {
                    id: movement.id,
                    companyId: state.companyId,
                    productId: state.productId,
                    type: state.type,
                    quantity: state.quantity.value,
                    reason: state.reason,
                    referenceId: state.referenceId,
                    userId: state.userId,
                    createdAt: state.createdAt,
                },
            });
        }
        catch (error) {
            const code = error?.code;
            if (code === 'P2002')
                return;
            throw error;
        }
    }
    async findAll(companyId, filter) {
        const rows = await this.prisma.stockMovement.findMany({
            where: {
                companyId,
                ...(filter?.productId ? { productId: filter.productId } : {}),
                ...(filter?.type ? { type: filter.type } : {}),
                ...(filter?.fromDate || filter?.toDate
                    ? {
                        createdAt: {
                            ...(filter.fromDate ? { gte: filter.fromDate } : {}),
                            ...(filter.toDate ? { lte: filter.toDate } : {}),
                        },
                    }
                    : {}),
            },
            orderBy: { createdAt: 'desc' },
        });
        return rows.map((row) => stock_movement_persistence_mapper_js_1.StockMovementPersistenceMapper.toDomain(row));
    }
};
exports.StockMovementRepositoryImpl = StockMovementRepositoryImpl;
exports.StockMovementRepositoryImpl = StockMovementRepositoryImpl = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], StockMovementRepositoryImpl);
//# sourceMappingURL=stock-movement.repository.impl.js.map