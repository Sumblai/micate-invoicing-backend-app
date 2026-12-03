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
exports.CategoryRepositoryImpl = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../../../../../core/infrastructure/persistence/prisma.service.js");
const category_persistence_mapper_js_1 = require("../mappers/category.persistence.mapper.js");
let CategoryRepositoryImpl = class CategoryRepositoryImpl {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findById(id, companyId) {
        const row = await this.prisma.category.findFirst({ where: { id, companyId } });
        return row ? category_persistence_mapper_js_1.CategoryPersistenceMapper.toDomain(row) : null;
    }
    async findByName(name, companyId) {
        const row = await this.prisma.category.findFirst({ where: { name, companyId } });
        return row ? category_persistence_mapper_js_1.CategoryPersistenceMapper.toDomain(row) : null;
    }
    async findAll(companyId) {
        const rows = await this.prisma.category.findMany({
            where: { companyId },
            orderBy: { name: 'asc' },
        });
        return rows.map((row) => category_persistence_mapper_js_1.CategoryPersistenceMapper.toDomain(row));
    }
    async save(category, ctx) {
        const tx = ctx.handle;
        const data = category_persistence_mapper_js_1.CategoryPersistenceMapper.toPersistence(category);
        await tx.category.upsert({
            where: { id: category.id },
            create: { id: category.id, ...data, createdAt: category.state.createdAt },
            update: data,
        });
    }
};
exports.CategoryRepositoryImpl = CategoryRepositoryImpl;
exports.CategoryRepositoryImpl = CategoryRepositoryImpl = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], CategoryRepositoryImpl);
//# sourceMappingURL=category.repository.impl.js.map