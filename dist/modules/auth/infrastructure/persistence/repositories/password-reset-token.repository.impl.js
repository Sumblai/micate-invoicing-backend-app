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
exports.PasswordResetTokenRepositoryImpl = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../../../../../core/infrastructure/persistence/prisma.service.js");
const password_reset_token_persistence_mapper_js_1 = require("../mappers/password-reset-token.persistence.mapper.js");
let PasswordResetTokenRepositoryImpl = class PasswordResetTokenRepositoryImpl {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async save(token) {
        const data = password_reset_token_persistence_mapper_js_1.PasswordResetTokenPersistenceMapper.toPersistence(token);
        await this.prisma.passwordReset.upsert({
            where: { id: token.id },
            create: { id: token.id, ...data },
            update: data,
        });
    }
    async findByTokenHash(tokenHash) {
        const row = await this.prisma.passwordReset.findFirst({
            where: { tokenHash },
        });
        return row ? password_reset_token_persistence_mapper_js_1.PasswordResetTokenPersistenceMapper.toDomain(row) : null;
    }
    async invalidateActive(userId) {
        await this.prisma.passwordReset.updateMany({
            where: { userId, usedAt: null },
            data: { usedAt: new Date() },
        });
    }
};
exports.PasswordResetTokenRepositoryImpl = PasswordResetTokenRepositoryImpl;
exports.PasswordResetTokenRepositoryImpl = PasswordResetTokenRepositoryImpl = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], PasswordResetTokenRepositoryImpl);
//# sourceMappingURL=password-reset-token.repository.impl.js.map