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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResetPasswordUseCase = void 0;
const common_1 = require("@nestjs/common");
const clock_port_js_1 = require("../../../../../core/application/ports/clock.port.js");
const index_js_1 = require("../../../../users/index.js");
const record_audit_use_case_js_1 = require("../../../../audit/application/use-cases/record-audit/record-audit.use-case.js");
const password_reset_token_entity_js_1 = require("../../../domain/entities/password-reset-token.entity.js");
const invalid_reset_token_exception_js_1 = require("../../../domain/exceptions/invalid-reset-token.exception.js");
const password_reset_token_repository_js_1 = require("../../../domain/repositories/password-reset-token.repository.js");
let ResetPasswordUseCase = class ResetPasswordUseCase {
    users;
    passwordResetTokens;
    passwordHasher;
    clock;
    recordAudit;
    constructor(users, passwordResetTokens, passwordHasher, clock, recordAudit) {
        this.users = users;
        this.passwordResetTokens = passwordResetTokens;
        this.passwordHasher = passwordHasher;
        this.clock = clock;
        this.recordAudit = recordAudit;
    }
    async execute(input) {
        const now = this.clock.now();
        const record = await this.passwordResetTokens.findByTokenHash(password_reset_token_entity_js_1.PasswordResetToken.hashRaw(input.token));
        if (!record || !record.isValid(now)) {
            throw new invalid_reset_token_exception_js_1.InvalidResetTokenException();
        }
        const password = index_js_1.UserPassword.create(input.password);
        await this.users.updatePasswordHash(record.userId, await this.passwordHasher.hash(password.value));
        record.markUsed(now);
        await this.passwordResetTokens.save(record);
        await this.recordAudit.execute({
            userId: record.userId,
            action: 'password_reset_completed',
            resource: 'auth',
        });
        return { message: 'Palavra-passe reposta com sucesso.' };
    }
};
exports.ResetPasswordUseCase = ResetPasswordUseCase;
exports.ResetPasswordUseCase = ResetPasswordUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(index_js_1.USER_REPOSITORY)),
    __param(1, (0, common_1.Inject)(password_reset_token_repository_js_1.PASSWORD_RESET_TOKEN_REPOSITORY)),
    __param(2, (0, common_1.Inject)(index_js_1.PASSWORD_HASHER_PORT)),
    __param(3, (0, common_1.Inject)(clock_port_js_1.CLOCK_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, record_audit_use_case_js_1.RecordAuditUseCase])
], ResetPasswordUseCase);
//# sourceMappingURL=reset-password.use-case.js.map