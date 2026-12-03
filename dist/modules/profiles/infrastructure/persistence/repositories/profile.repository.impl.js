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
exports.ProfileRepositoryImpl = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../../../../../core/infrastructure/persistence/prisma.service.js");
const profile_persistence_mapper_js_1 = require("../mappers/profile.persistence.mapper.js");
let ProfileRepositoryImpl = class ProfileRepositoryImpl {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findById(id) {
        const row = await this.prisma.profile.findUnique({ where: { id } });
        return row ? profile_persistence_mapper_js_1.ProfilePersistenceMapper.toDomain(row) : null;
    }
    async findByName(name) {
        const row = await this.prisma.profile.findUnique({ where: { name } });
        return row ? profile_persistence_mapper_js_1.ProfilePersistenceMapper.toDomain(row) : null;
    }
    async findAll() {
        const rows = await this.prisma.profile.findMany({
            orderBy: { name: 'asc' },
        });
        return rows.map((row) => profile_persistence_mapper_js_1.ProfilePersistenceMapper.toDomain(row));
    }
    async save(profile) {
        const data = profile_persistence_mapper_js_1.ProfilePersistenceMapper.toPersistence(profile);
        await this.prisma.profile.upsert({
            where: { id: profile.id },
            create: { id: profile.id, ...data },
            update: data,
        });
    }
};
exports.ProfileRepositoryImpl = ProfileRepositoryImpl;
exports.ProfileRepositoryImpl = ProfileRepositoryImpl = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], ProfileRepositoryImpl);
//# sourceMappingURL=profile.repository.impl.js.map