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
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const authentication_1 = require("@nestjs/authentication");
const authorization_1 = require("@nestjs/authorization");
const auth_response_mapper_js_1 = require("../../../application/mappers/auth-response.mapper.js");
const request_password_reset_use_case_js_1 = require("../../../application/use-cases/request-password-reset/request-password-reset.use-case.js");
const register_company_use_case_js_1 = require("../../../application/use-cases/register-company/register-company.use-case.js");
const reset_password_use_case_js_1 = require("../../../application/use-cases/reset-password/reset-password.use-case.js");
const sign_in_use_case_js_1 = require("../../../application/use-cases/sign-in/sign-in.use-case.js");
const register_company_request_js_1 = require("../dtos/requests/register-company.request.js");
const password_reset_request_js_1 = require("../dtos/requests/password-reset.request.js");
const sign_in_request_js_1 = require("../dtos/requests/sign-in.request.js");
let AuthController = class AuthController {
    signIn;
    registerCompany;
    requestPasswordReset;
    resetPassword;
    constructor(signIn, registerCompany, requestPasswordReset, resetPassword) {
        this.signIn = signIn;
        this.registerCompany = registerCompany;
        this.requestPasswordReset = requestPasswordReset;
        this.resetPassword = resetPassword;
    }
    async login(body) {
        const result = await this.signIn.execute(body);
        return {
            user: auth_response_mapper_js_1.AuthResponseMapper.toUserResponse(result.user),
            accessToken: result.accessToken,
            expiresIn: result.expiresIn,
        };
    }
    async register(body) {
        const result = await this.registerCompany.execute({
            company: {
                name: body.companyName,
                vatNumber: body.vatNumber,
                vatRegime: body.vatRegime,
                address: body.address,
                phone: body.phone,
                email: body.companyEmail,
            },
            admin: {
                name: body.adminName,
                email: body.adminEmail,
                password: body.adminPassword,
            },
        });
        return {
            companyId: result.companyId,
            message: 'Empresa registada com sucesso. Faça login para continuar.',
        };
    }
    requestReset(body) {
        return this.requestPasswordReset.execute(body);
    }
    confirmReset(body) {
        return this.resetPassword.execute(body);
    }
    me(user) {
        return auth_response_mapper_js_1.AuthResponseMapper.toUserResponse(user);
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, authentication_1.Public)(),
    (0, common_1.Post)('login'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [sign_in_request_js_1.SignInDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, authentication_1.Public)(),
    (0, common_1.Post)('register-company'),
    (0, common_1.HttpCode)(201),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [register_company_request_js_1.RegisterCompanyDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "register", null);
__decorate([
    (0, authentication_1.Public)(),
    (0, common_1.Post)('password-reset/request'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [password_reset_request_js_1.RequestPasswordResetDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "requestReset", null);
__decorate([
    (0, authentication_1.Public)(),
    (0, common_1.Post)('password-reset/confirm'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [password_reset_request_js_1.ResetPasswordDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "confirmReset", null);
__decorate([
    (0, common_1.Get)('me'),
    authorization_1.Can.Anyone(),
    __param(0, (0, authentication_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Object)
], AuthController.prototype, "me", null);
exports.AuthController = AuthController = __decorate([
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [sign_in_use_case_js_1.SignInUseCase,
        register_company_use_case_js_1.RegisterCompanyUseCase,
        request_password_reset_use_case_js_1.RequestPasswordResetUseCase,
        reset_password_use_case_js_1.ResetPasswordUseCase])
], AuthController);
//# sourceMappingURL=auth.controller.js.map