"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompanyModule = void 0;
const common_1 = require("@nestjs/common");
const configure_company_use_case_js_1 = require("./application/use-cases/configure-company/configure-company.use-case.js");
const find_company_use_case_js_1 = require("./application/use-cases/find-company/find-company.use-case.js");
const company_repository_js_1 = require("./domain/repositories/company.repository.js");
const company_repository_impl_js_1 = require("./infrastructure/persistence/repositories/company.repository.impl.js");
const company_controller_js_1 = require("./presentation/http/controllers/company.controller.js");
const company_policy_js_1 = require("./presentation/http/policies/company.policy.js");
let CompanyModule = class CompanyModule {
};
exports.CompanyModule = CompanyModule;
exports.CompanyModule = CompanyModule = __decorate([
    (0, common_1.Module)({
        controllers: [company_controller_js_1.CompanyController],
        providers: [
            configure_company_use_case_js_1.ConfigureCompanyUseCase,
            find_company_use_case_js_1.FindCompanyUseCase,
            company_repository_impl_js_1.CompanyRepositoryImpl,
            { provide: company_repository_js_1.COMPANY_REPOSITORY, useExisting: company_repository_impl_js_1.CompanyRepositoryImpl },
            company_policy_js_1.CompanyPolicy,
        ],
        exports: [
            company_repository_js_1.COMPANY_REPOSITORY,
            find_company_use_case_js_1.FindCompanyUseCase,
            configure_company_use_case_js_1.ConfigureCompanyUseCase,
            company_policy_js_1.CompanyPolicy,
        ],
    })
], CompanyModule);
//# sourceMappingURL=company.module.js.map