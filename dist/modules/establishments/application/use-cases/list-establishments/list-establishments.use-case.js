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
exports.ListEstablishmentsUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const find_company_use_case_js_1 = require("../../../../company/application/use-cases/find-company/find-company.use-case.js");
const establishment_repository_js_1 = require("../../../domain/repositories/establishment.repository.js");
let ListEstablishmentsUseCase = class ListEstablishmentsUseCase {
    establishments;
    findCompany;
    context;
    constructor(establishments, findCompany, context) {
        this.establishments = establishments;
        this.findCompany = findCompany;
        this.context = context;
    }
    async execute() {
        const companyId = this.context.requireUser().companyId;
        const company = await this.findCompany.execute(companyId);
        return this.establishments.findAll(company.id);
    }
};
exports.ListEstablishmentsUseCase = ListEstablishmentsUseCase;
exports.ListEstablishmentsUseCase = ListEstablishmentsUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(establishment_repository_js_1.ESTABLISHMENT_REPOSITORY)),
    __metadata("design:paramtypes", [Object, find_company_use_case_js_1.FindCompanyUseCase,
        authentication_1.AuthenticationContext])
], ListEstablishmentsUseCase);
//# sourceMappingURL=list-establishments.use-case.js.map