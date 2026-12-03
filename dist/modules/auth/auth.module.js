"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const common_1 = require("@nestjs/common");
const audit_module_js_1 = require("../audit/audit.module.js");
const company_module_js_1 = require("../company/company.module.js");
const profiles_module_js_1 = require("../profiles/profiles.module.js");
const users_module_js_1 = require("../users/users.module.js");
const register_company_use_case_js_1 = require("./application/use-cases/register-company/register-company.use-case.js");
const request_password_reset_use_case_js_1 = require("./application/use-cases/request-password-reset/request-password-reset.use-case.js");
const reset_password_use_case_js_1 = require("./application/use-cases/reset-password/reset-password.use-case.js");
const sign_in_use_case_js_1 = require("./application/use-cases/sign-in/sign-in.use-case.js");
const password_reset_token_repository_js_1 = require("./domain/repositories/password-reset-token.repository.js");
const password_reset_token_repository_impl_js_1 = require("./infrastructure/persistence/repositories/password-reset-token.repository.impl.js");
const jwt_auth_provider_js_1 = require("./infrastructure/services/jwt-auth.provider.js");
const auth_controller_js_1 = require("./presentation/http/controllers/auth.controller.js");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [users_module_js_1.UsersModule, company_module_js_1.CompanyModule, profiles_module_js_1.ProfilesModule, audit_module_js_1.AuditModule],
        controllers: [auth_controller_js_1.AuthController],
        providers: [
            sign_in_use_case_js_1.SignInUseCase,
            register_company_use_case_js_1.RegisterCompanyUseCase,
            request_password_reset_use_case_js_1.RequestPasswordResetUseCase,
            reset_password_use_case_js_1.ResetPasswordUseCase,
            password_reset_token_repository_impl_js_1.PasswordResetTokenRepositoryImpl,
            {
                provide: password_reset_token_repository_js_1.PASSWORD_RESET_TOKEN_REPOSITORY,
                useExisting: password_reset_token_repository_impl_js_1.PasswordResetTokenRepositoryImpl,
            },
            jwt_auth_provider_js_1.JwtAuth,
        ],
        exports: [sign_in_use_case_js_1.SignInUseCase],
    })
], AuthModule);
//# sourceMappingURL=auth.module.js.map