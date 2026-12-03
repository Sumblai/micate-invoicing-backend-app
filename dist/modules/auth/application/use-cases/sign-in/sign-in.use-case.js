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
exports.SignInUseCase = void 0;
const common_1 = require("@nestjs/common");
const authentication_1 = require("@nestjs/authentication");
const index_js_1 = require("../../../../users/index.js");
const record_audit_use_case_js_1 = require("../../../../audit/application/use-cases/record-audit/record-audit.use-case.js");
const invalid_credentials_exception_js_1 = require("../../../domain/exceptions/invalid-credentials.exception.js");
let SignInUseCase = class SignInUseCase {
    users;
    passwordHasher;
    tokens;
    recordAudit;
    constructor(users, passwordHasher, tokens, recordAudit) {
        this.users = users;
        this.passwordHasher = passwordHasher;
        this.tokens = tokens;
        this.recordAudit = recordAudit;
    }
    async execute(input) {
        const email = input.email.toLowerCase().trim();
        const found = await this.users.findCredentials(email);
        const valid = await this.passwordHasher.verify(input.password, found?.passwordHash);
        if (!valid || !found || !found.user.active) {
            await this.recordAudit.execute({
                userId: null,
                action: 'login_failed',
                resource: 'auth',
                details: { email },
            });
            throw new invalid_credentials_exception_js_1.InvalidCredentialsException();
        }
        if (this.passwordHasher.needsRehash(found.passwordHash)) {
            await this.users.updatePasswordHash(found.user.id, await this.passwordHasher.hash(input.password));
        }
        await this.recordAudit.execute({
            userId: found.user.id,
            action: 'login_succeeded',
            resource: 'auth',
        });
        const issued = await this.tokens.issue(found.user.id, {
            method: 'password',
        });
        return {
            user: found.user,
            accessToken: issued.accessToken,
            expiresIn: issued.expiresIn,
        };
    }
};
exports.SignInUseCase = SignInUseCase;
exports.SignInUseCase = SignInUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(index_js_1.USER_REPOSITORY)),
    __param(1, (0, common_1.Inject)(index_js_1.PASSWORD_HASHER_PORT)),
    __metadata("design:paramtypes", [Object, Object, authentication_1.TokenService,
        record_audit_use_case_js_1.RecordAuditUseCase])
], SignInUseCase);
//# sourceMappingURL=sign-in.use-case.js.map