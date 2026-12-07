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
var RequestFiscalSeriesUseCase_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequestFiscalSeriesUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const id_generator_port_js_1 = require("../../../../../core/application/ports/id-generator.port.js");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const find_company_use_case_js_1 = require("../../../../company/application/use-cases/find-company/find-company.use-case.js");
const agt_gateway_interface_js_1 = require("../../interfaces/agt-gateway.interface.js");
const fiscal_series_entity_js_1 = require("../../../domain/entities/fiscal-series.entity.js");
const fiscal_document_repository_js_1 = require("../../../domain/repositories/fiscal-document.repository.js");
let RequestFiscalSeriesUseCase = RequestFiscalSeriesUseCase_1 = class RequestFiscalSeriesUseCase {
    series;
    agt;
    unitOfWork;
    ids;
    findCompany;
    context;
    logger = new common_1.Logger(RequestFiscalSeriesUseCase_1.name);
    constructor(series, agt, unitOfWork, ids, findCompany, context) {
        this.series = series;
        this.agt = agt;
        this.unitOfWork = unitOfWork;
        this.ids = ids;
        this.findCompany = findCompany;
        this.context = context;
    }
    async execute(input) {
        const companyId = this.context.requireUser().companyId;
        const company = await this.findCompany.execute(companyId);
        const establishmentNumber = input.establishmentNumber ?? '1';
        const year = new Date().getFullYear();
        const contingency = input.contingency ?? false;
        const existing = await this.series.findActiveByType(companyId, input.documentType, contingency);
        if (existing) {
            return { series: existing, fromAgt: false };
        }
        let code;
        let fromAgt = true;
        try {
            const result = await this.agt.requestSeries({
                taxRegistrationNumber: company.state.vatNumber.value,
                establishmentNumber,
                seriesYear: year,
                documentType: input.documentType,
                contingency,
            });
            code = result.seriesCode;
        }
        catch (error) {
            if (process.env['NODE_ENV'] === 'production')
                throw error;
            fromAgt = false;
            const suffix = companyId.replace(/-/g, '').slice(0, 8);
            code = `DEV-${input.documentType}${String(year).slice(-2)}-${suffix}`;
            this.logger.warn(`AGT indisponível — série de desenvolvimento criada: ${code}`);
        }
        const series = fiscal_series_entity_js_1.FiscalSeries.create({
            id: this.ids.generate(),
            companyId: company.id,
            establishmentNumber,
            documentType: input.documentType,
            code,
            seriesYear: year,
            contingency: input.contingency ?? false,
        });
        await this.unitOfWork.runInTransaction(async (ctx) => {
            await this.series.save(series, ctx);
        });
        return { series, fromAgt };
    }
};
exports.RequestFiscalSeriesUseCase = RequestFiscalSeriesUseCase;
exports.RequestFiscalSeriesUseCase = RequestFiscalSeriesUseCase = RequestFiscalSeriesUseCase_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(fiscal_document_repository_js_1.FISCAL_SERIES_REPOSITORY)),
    __param(1, (0, common_1.Inject)(agt_gateway_interface_js_1.AGT_GATEWAY)),
    __param(2, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(3, (0, common_1.Inject)(id_generator_port_js_1.ID_GENERATOR_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, find_company_use_case_js_1.FindCompanyUseCase,
        authentication_1.AuthenticationContext])
], RequestFiscalSeriesUseCase);
//# sourceMappingURL=request-fiscal-series.use-case.js.map