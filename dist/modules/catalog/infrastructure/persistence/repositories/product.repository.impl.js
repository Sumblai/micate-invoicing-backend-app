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
exports.ProductRepositoryImpl = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../../../../../core/infrastructure/persistence/prisma.service.js");
const product_persistence_mapper_js_1 = require("../mappers/product.persistence.mapper.js");
let ProductRepositoryImpl = class ProductRepositoryImpl {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findById(id, companyId) {
        const row = await this.prisma.product.findFirst({ where: { id, companyId } });
        return row ? product_persistence_mapper_js_1.ProductPersistenceMapper.toDomain(row) : null;
    }
    async findByCode(code, companyId) {
        const row = await this.prisma.product.findFirst({ where: { code, companyId } });
        return row ? product_persistence_mapper_js_1.ProductPersistenceMapper.toDomain(row) : null;
    }
    async findByBarcode(barcode, companyId) {
        const row = await this.prisma.product.findFirst({ where: { barcode, companyId } });
        return row ? product_persistence_mapper_js_1.ProductPersistenceMapper.toDomain(row) : null;
    }
    async findAll(companyId, filter) {
        const rows = await this.prisma.product.findMany({
            where: {
                companyId,
                ...(filter?.active !== undefined ? { active: filter.active } : {}),
                ...(filter?.categoryId ? { categoryId: filter.categoryId } : {}),
                ...(filter?.productType ? { productType: filter.productType } : {}),
                ...(filter?.search
                    ? {
                        OR: [
                            { name: { contains: filter.search, mode: 'insensitive' } },
                            { code: { contains: filter.search, mode: 'insensitive' } },
                            { barcode: { contains: filter.search, mode: 'insensitive' } },
                        ],
                    }
                    : {}),
            },
            orderBy: { name: 'asc' },
        });
        return rows.map((row) => product_persistence_mapper_js_1.ProductPersistenceMapper.toDomain(row));
    }
    async save(product, ctx) {
        const tx = ctx.handle;
        const data = product_persistence_mapper_js_1.ProductPersistenceMapper.toPersistence(product);
        await tx.product.upsert({
            where: { id: product.id },
            create: { id: product.id, ...data, createdAt: product.state.createdAt },
            update: data,
        });
    }
};
exports.ProductRepositoryImpl = ProductRepositoryImpl;
exports.ProductRepositoryImpl = ProductRepositoryImpl = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], ProductRepositoryImpl);
//# sourceMappingURL=product.repository.impl.js.map