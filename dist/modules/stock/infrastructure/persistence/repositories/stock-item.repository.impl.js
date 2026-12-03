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
exports.StockItemRepositoryImpl = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../../../../../core/infrastructure/persistence/prisma.service.js");
const stock_item_persistence_mapper_js_1 = require("../mappers/stock-item.persistence.mapper.js");
let StockItemRepositoryImpl = class StockItemRepositoryImpl {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findById(id, companyId) {
        const row = await this.prisma.stockItem.findFirst({ where: { id, companyId } });
        return row ? stock_item_persistence_mapper_js_1.StockItemPersistenceMapper.toDomain(row) : null;
    }
    async findByProductId(productId, companyId) {
        const row = await this.prisma.stockItem.findFirst({
            where: { productId, companyId },
        });
        return row ? stock_item_persistence_mapper_js_1.StockItemPersistenceMapper.toDomain(row) : null;
    }
    async findAll(companyId) {
        const rows = await this.prisma.stockItem.findMany({
            where: { companyId },
            orderBy: { updatedAt: 'desc' },
        });
        return rows.map((row) => stock_item_persistence_mapper_js_1.StockItemPersistenceMapper.toDomain(row));
    }
    async save(item, ctx) {
        const tx = ctx.handle;
        const data = stock_item_persistence_mapper_js_1.StockItemPersistenceMapper.toPersistence(item);
        await tx.stockItem.upsert({
            where: { id: item.id },
            create: { id: item.id, ...data },
            update: data,
        });
    }
};
exports.StockItemRepositoryImpl = StockItemRepositoryImpl;
exports.StockItemRepositoryImpl = StockItemRepositoryImpl = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], StockItemRepositoryImpl);
//# sourceMappingURL=stock-item.repository.impl.js.map