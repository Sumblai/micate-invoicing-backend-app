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
exports.CompanyController = void 0;
const common_1 = require("@nestjs/common");
const authentication_1 = require("@nestjs/authentication");
const authorization_1 = require("@nestjs/authorization");
const company_response_mapper_js_1 = require("../../../application/mappers/company-response.mapper.js");
const configure_company_use_case_js_1 = require("../../../application/use-cases/configure-company/configure-company.use-case.js");
const find_company_use_case_js_1 = require("../../../application/use-cases/find-company/find-company.use-case.js");
const configure_company_request_js_1 = require("../dtos/requests/configure-company.request.js");
const company_policy_js_1 = require("../policies/company.policy.js");
let CompanyController = class CompanyController {
    findCompany;
    configureCompany;
    constructor(findCompany, configureCompany) {
        this.findCompany = findCompany;
        this.configureCompany = configureCompany;
    }
    async get(user) {
        const company = await this.findCompany.execute(user.companyId);
        return company_response_mapper_js_1.CompanyResponseMapper.toResponse(company);
    }
    async configure(body) {
        const company = await this.configureCompany.execute(body);
        return company_response_mapper_js_1.CompanyResponseMapper.toResponse(company);
    }
};
exports.CompanyController = CompanyController;
__decorate([
    (0, common_1.Get)(),
    authorization_1.Can.Anyone(),
    __param(0, (0, authentication_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CompanyController.prototype, "get", null);
__decorate([
    (0, common_1.Put)(),
    (0, authorization_1.Can)(company_policy_js_1.CompanyPolicy, 'manage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [configure_company_request_js_1.ConfigureCompanyDto]),
    __metadata("design:returntype", Promise)
], CompanyController.prototype, "configure", null);
exports.CompanyController = CompanyController = __decorate([
    (0, common_1.Controller)('company'),
    __metadata("design:paramtypes", [find_company_use_case_js_1.FindCompanyUseCase,
        configure_company_use_case_js_1.ConfigureCompanyUseCase])
], CompanyController);
//# sourceMappingURL=company.controller.js.map