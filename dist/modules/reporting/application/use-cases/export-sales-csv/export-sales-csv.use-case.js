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
exports.ExportSalesCsvUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const reporting_repository_js_1 = require("../../../domain/repositories/reporting.repository.js");
let ExportSalesCsvUseCase = class ExportSalesCsvUseCase {
    reporting;
    context;
    constructor(reporting, context) {
        this.reporting = reporting;
        this.context = context;
    }
    async execute(input) {
        const companyId = this.context.requireUser().companyId;
        const rows = await this.reporting.salesExportRows(companyId, input);
        const header = 'Numero;Data;Operador;MetodoPagamento;Total;Estado';
        const lines = rows.map((row) => [
            row.saleNumber,
            row.date,
            row.operatorId,
            row.paymentMethod,
            row.total.toFixed(2),
            row.status,
        ].join(';'));
        const csv = '\uFEFF' + [header, ...lines].join('\r\n');
        return { filename: 'relatorio-vendas.csv', csv };
    }
};
exports.ExportSalesCsvUseCase = ExportSalesCsvUseCase;
exports.ExportSalesCsvUseCase = ExportSalesCsvUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(reporting_repository_js_1.REPORTING_REPOSITORY)),
    __metadata("design:paramtypes", [Object, authentication_1.AuthenticationContext])
], ExportSalesCsvUseCase);
//# sourceMappingURL=export-sales-csv.use-case.js.map