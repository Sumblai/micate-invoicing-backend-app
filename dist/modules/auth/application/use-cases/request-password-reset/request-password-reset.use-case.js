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
exports.RequestPasswordResetUseCase = void 0;
const common_1 = require("@nestjs/common");
const clock_port_js_1 = require("../../../../../core/application/ports/clock.port.js");
const id_generator_port_js_1 = require("../../../../../core/application/ports/id-generator.port.js");
const index_js_1 = require("../../../../users/index.js");
const record_audit_use_case_js_1 = require("../../../../audit/application/use-cases/record-audit/record-audit.use-case.js");
const password_reset_token_entity_js_1 = require("../../../domain/entities/password-reset-token.entity.js");
const password_reset_token_repository_js_1 = require("../../../domain/repositories/password-reset-token.repository.js");
let RequestPasswordResetUseCase = class RequestPasswordResetUseCase {
    users;
    passwordResetTokens;
    clock;
    ids;
    recordAudit;
    constructor(users, passwordResetTokens, clock, ids, recordAudit) {
        this.users = users;
        this.passwordResetTokens = passwordResetTokens;
        this.clock = clock;
        this.ids = ids;
        this.recordAudit = recordAudit;
    }
    async execute(input) {
        const email = input.email.toLowerCase().trim();
        const user = await this.users.findAuthUserByEmail(email);
        const message = 'Se o email existir, será enviado um pedido de recuperação.';
        if (user && user.active) {
            await this.passwordResetTokens.invalidateActive(user.id);
            const { token, rawToken } = password_reset_token_entity_js_1.PasswordResetToken.create({
                id: this.ids.generate(),
                userId: user.id,
                now: this.clock.now(),
            });
            await this.passwordResetTokens.save(token);
            await this.recordAudit.execute({
                userId: user.id,
                action: 'password_reset_requested',
                resource: 'auth',
            });
            const isProduction = process.env['NODE_ENV'] === 'production';
            return { message, ...(isProduction ? {} : { token: rawToken }) };
        }
        await this.recordAudit.execute({
            userId: null,
            action: 'password_reset_requested_unknown_email',
            resource: 'auth',
            details: { email },
        });
        return { message };
    }
};
exports.RequestPasswordResetUseCase = RequestPasswordResetUseCase;
exports.RequestPasswordResetUseCase = RequestPasswordResetUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(index_js_1.USER_REPOSITORY)),
    __param(1, (0, common_1.Inject)(password_reset_token_repository_js_1.PASSWORD_RESET_TOKEN_REPOSITORY)),
    __param(2, (0, common_1.Inject)(clock_port_js_1.CLOCK_PORT)),
    __param(3, (0, common_1.Inject)(id_generator_port_js_1.ID_GENERATOR_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, record_audit_use_case_js_1.RecordAuditUseCase])
], RequestPasswordResetUseCase);
//# sourceMappingURL=request-password-reset.use-case.js.map