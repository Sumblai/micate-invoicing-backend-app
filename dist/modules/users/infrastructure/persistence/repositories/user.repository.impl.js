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
exports.UserRepositoryImpl = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../../../../../core/infrastructure/persistence/prisma.service.js");
const user_status_enum_js_1 = require("../../../domain/enums/user-status.enum.js");
const user_persistence_mapper_js_1 = require("../mappers/user.persistence.mapper.js");
const AUTH_USER_INCLUDE = {
    profile: { select: { id: true, name: true, description: true, permissions: true } },
};
let UserRepositoryImpl = class UserRepositoryImpl {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findById(id, companyId) {
        const row = await this.prisma.user.findFirst({ where: { id, companyId } });
        return row ? user_persistence_mapper_js_1.UserPersistenceMapper.toDomain(row) : null;
    }
    async findByEmail(email) {
        const row = await this.prisma.user.findUnique({ where: { email } });
        return row ? user_persistence_mapper_js_1.UserPersistenceMapper.toDomain(row) : null;
    }
    async findCredentials(email) {
        const row = await this.prisma.user.findUnique({
            where: { email },
            include: AUTH_USER_INCLUDE,
        });
        if (!row)
            return null;
        return {
            user: user_persistence_mapper_js_1.UserPersistenceMapper.toAuthUser(row),
            passwordHash: row.passwordHash,
        };
    }
    async findAuthUserById(id) {
        const row = await this.prisma.user.findUnique({
            where: { id },
            include: AUTH_USER_INCLUDE,
        });
        return row ? user_persistence_mapper_js_1.UserPersistenceMapper.toAuthUser(row) : null;
    }
    async findAuthUserByEmail(email) {
        const row = await this.prisma.user.findUnique({
            where: { email },
            include: AUTH_USER_INCLUDE,
        });
        return row ? user_persistence_mapper_js_1.UserPersistenceMapper.toAuthUser(row) : null;
    }
    async findAll(companyId, filter) {
        const rows = await this.prisma.user.findMany({
            where: {
                companyId,
                ...(filter?.status === user_status_enum_js_1.UserStatus.ACTIVE ? { active: true } : {}),
                ...(filter?.status === user_status_enum_js_1.UserStatus.INACTIVE ? { active: false } : {}),
                ...(filter?.profileId ? { profileId: filter.profileId } : {}),
                ...(filter?.search
                    ? {
                        OR: [
                            { name: { contains: filter.search, mode: 'insensitive' } },
                            { email: { contains: filter.search, mode: 'insensitive' } },
                        ],
                    }
                    : {}),
            },
            orderBy: { createdAt: 'asc' },
        });
        return rows.map((row) => user_persistence_mapper_js_1.UserPersistenceMapper.toDomain(row));
    }
    async save(user, ctx) {
        const tx = ctx.handle;
        const data = user_persistence_mapper_js_1.UserPersistenceMapper.toPersistence(user);
        await tx.user.upsert({
            where: { id: user.id },
            create: { id: user.id, ...data, createdAt: user.state.createdAt },
            update: data,
        });
    }
    async updatePasswordHash(id, passwordHash) {
        await this.prisma.user.update({
            where: { id },
            data: { passwordHash, updatedAt: new Date() },
        });
    }
};
exports.UserRepositoryImpl = UserRepositoryImpl;
exports.UserRepositoryImpl = UserRepositoryImpl = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], UserRepositoryImpl);
//# sourceMappingURL=user.repository.impl.js.map