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
exports.EstablishmentRepositoryImpl = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../../../../../core/infrastructure/persistence/prisma.service.js");
const establishment_persistence_mapper_js_1 = require("../mappers/establishment.persistence.mapper.js");
let EstablishmentRepositoryImpl = class EstablishmentRepositoryImpl {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findById(id) {
        const row = await this.prisma.establishment.findUnique({ where: { id } });
        return row ? establishment_persistence_mapper_js_1.EstablishmentPersistenceMapper.toDomain(row) : null;
    }
    async findByCode(companyId, code) {
        const row = await this.prisma.establishment.findUnique({
            where: { companyId_code: { companyId, code } },
        });
        return row ? establishment_persistence_mapper_js_1.EstablishmentPersistenceMapper.toDomain(row) : null;
    }
    async findAll(companyId) {
        const rows = await this.prisma.establishment.findMany({
            where: { companyId },
            orderBy: { createdAt: 'asc' },
        });
        return rows.map((row) => establishment_persistence_mapper_js_1.EstablishmentPersistenceMapper.toDomain(row));
    }
    async save(establishment, ctx) {
        const tx = ctx.handle;
        const data = establishment_persistence_mapper_js_1.EstablishmentPersistenceMapper.toPersistence(establishment);
        await tx.establishment.upsert({
            where: { id: establishment.id },
            create: {
                id: establishment.id,
                ...data,
                createdAt: establishment.state.createdAt,
            },
            update: data,
        });
    }
};
exports.EstablishmentRepositoryImpl = EstablishmentRepositoryImpl;
exports.EstablishmentRepositoryImpl = EstablishmentRepositoryImpl = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], EstablishmentRepositoryImpl);
//# sourceMappingURL=establishment.repository.impl.js.map