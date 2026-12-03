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
exports.ConfigureCompanyUseCase = void 0;
const common_1 = require("@nestjs/common");
const authentication_1 = require("@nestjs/authentication");
const id_generator_port_js_1 = require("../../../../../core/application/ports/id-generator.port.js");
const outbox_port_js_1 = require("../../../../../core/application/ports/outbox.port.js");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const company_entity_js_1 = require("../../../domain/entities/company.entity.js");
const company_not_found_exception_js_1 = require("../../../domain/exceptions/company-not-found.exception.js");
const company_repository_js_1 = require("../../../domain/repositories/company.repository.js");
let ConfigureCompanyUseCase = class ConfigureCompanyUseCase {
    companies;
    unitOfWork;
    outbox;
    ids;
    context;
    constructor(companies, unitOfWork, outbox, ids, context) {
        this.companies = companies;
        this.unitOfWork = unitOfWork;
        this.outbox = outbox;
        this.ids = ids;
        this.context = context;
    }
    async execute(input) {
        const companyId = this.context.requireUser().companyId;
        const existing = await this.companies.findById(companyId);
        const company = existing
            ? (existing.update(input), existing)
            : company_entity_js_1.Company.create({ id: companyId, ...input });
        await this.unitOfWork.runInTransaction(async (ctx) => {
            await this.companies.save(company, ctx);
            await this.outbox.record(company.pullDomainEvents(), ctx);
        });
        const saved = await this.companies.findById(companyId);
        if (!saved)
            throw new company_not_found_exception_js_1.CompanyNotFoundException();
        return saved;
    }
};
exports.ConfigureCompanyUseCase = ConfigureCompanyUseCase;
exports.ConfigureCompanyUseCase = ConfigureCompanyUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(company_repository_js_1.COMPANY_REPOSITORY)),
    __param(1, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(2, (0, common_1.Inject)(outbox_port_js_1.OUTBOX_PORT)),
    __param(3, (0, common_1.Inject)(id_generator_port_js_1.ID_GENERATOR_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, authentication_1.AuthenticationContext])
], ConfigureCompanyUseCase);
//# sourceMappingURL=configure-company.use-case.js.map