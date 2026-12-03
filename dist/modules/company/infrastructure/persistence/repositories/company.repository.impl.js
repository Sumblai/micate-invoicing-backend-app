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
exports.CompanyRepositoryImpl = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../../../../../core/infrastructure/persistence/prisma.service.js");
const company_persistence_mapper_js_1 = require("../mappers/company.persistence.mapper.js");
let CompanyRepositoryImpl = class CompanyRepositoryImpl {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findById(companyId) {
        const row = await this.prisma.company.findUnique({ where: { id: companyId } });
        return row ? company_persistence_mapper_js_1.CompanyPersistenceMapper.toDomain(row) : null;
    }
    async findAny() {
        const row = await this.prisma.company.findFirst({
            orderBy: { createdAt: 'asc' },
        });
        return row ? company_persistence_mapper_js_1.CompanyPersistenceMapper.toDomain(row) : null;
    }
    async save(company, ctx) {
        const tx = ctx.handle;
        const data = company_persistence_mapper_js_1.CompanyPersistenceMapper.toPersistence(company);
        await tx.company.upsert({
            where: { id: company.id },
            create: { id: company.id, ...data, createdAt: company.state.createdAt },
            update: data,
        });
    }
};
exports.CompanyRepositoryImpl = CompanyRepositoryImpl;
exports.CompanyRepositoryImpl = CompanyRepositoryImpl = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], CompanyRepositoryImpl);
//# sourceMappingURL=company.repository.impl.js.map