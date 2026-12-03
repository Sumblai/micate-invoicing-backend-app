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
exports.ReportingController = void 0;
const common_1 = require("@nestjs/common");
const authorization_1 = require("@nestjs/authorization");
const export_sales_csv_use_case_js_1 = require("../../../application/use-cases/export-sales-csv/export-sales-csv.use-case.js");
const get_operator_performance_use_case_js_1 = require("../../../application/use-cases/get-operator-performance/get-operator-performance.use-case.js");
const get_sales_dashboard_use_case_js_1 = require("../../../application/use-cases/get-sales-dashboard/get-sales-dashboard.use-case.js");
const get_stock_report_use_case_js_1 = require("../../../application/use-cases/get-stock-report/get-stock-report.use-case.js");
const get_top_products_use_case_js_1 = require("../../../application/use-cases/get-top-products/get-top-products.use-case.js");
const reporting_repository_js_1 = require("../../../domain/repositories/reporting.repository.js");
const common_2 = require("@nestjs/common");
const authentication_1 = require("@nestjs/authentication");
let ReportingController = class ReportingController {
    salesDashboard;
    topProducts;
    operatorPerformance;
    stockReport;
    exportSalesCsv;
    reporting;
    constructor(salesDashboard, topProducts, operatorPerformance, stockReport, exportSalesCsv, reporting) {
        this.salesDashboard = salesDashboard;
        this.topProducts = topProducts;
        this.operatorPerformance = operatorPerformance;
        this.stockReport = stockReport;
        this.exportSalesCsv = exportSalesCsv;
        this.reporting = reporting;
    }
    sales(fromDate, toDate) {
        return this.salesDashboard.execute(this.period(fromDate, toDate));
    }
    topProductsList(fromDate, toDate, limit) {
        return this.topProducts.execute({
            ...this.period(fromDate, toDate),
            limit: limit ? Number(limit) : undefined,
        });
    }
    operators(fromDate, toDate) {
        return this.operatorPerformance.execute(this.period(fromDate, toDate));
    }
    stock() {
        return this.stockReport.execute();
    }
    invoicing(user, fromDate, toDate) {
        return this.reporting.invoicingReport(user.companyId, this.period(fromDate, toDate));
    }
    async exportSales(fromDate, toDate) {
        const result = await this.exportSalesCsv.execute(this.period(fromDate, toDate));
        return new common_1.StreamableFile(Buffer.from(result.csv, 'utf8'), {
            type: 'text/csv; charset=utf-8',
            disposition: `attachment; filename="${result.filename}"`,
        });
    }
    period(fromDate, toDate) {
        return {
            fromDate: fromDate ? new Date(fromDate) : undefined,
            toDate: toDate ? new Date(toDate) : undefined,
        };
    }
};
exports.ReportingController = ReportingController;
__decorate([
    (0, common_1.Get)('sales'),
    authorization_1.Can.Anyone(),
    __param(0, (0, common_1.Query)('fromDate')),
    __param(1, (0, common_1.Query)('toDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ReportingController.prototype, "sales", null);
__decorate([
    (0, common_1.Get)('top-products'),
    authorization_1.Can.Anyone(),
    __param(0, (0, common_1.Query)('fromDate')),
    __param(1, (0, common_1.Query)('toDate')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], ReportingController.prototype, "topProductsList", null);
__decorate([
    (0, common_1.Get)('operators'),
    authorization_1.Can.Anyone(),
    __param(0, (0, common_1.Query)('fromDate')),
    __param(1, (0, common_1.Query)('toDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ReportingController.prototype, "operators", null);
__decorate([
    (0, common_1.Get)('stock'),
    authorization_1.Can.Anyone(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReportingController.prototype, "stock", null);
__decorate([
    (0, common_1.Get)('invoicing'),
    authorization_1.Can.Anyone(),
    __param(0, (0, authentication_1.CurrentUser)()),
    __param(1, (0, common_1.Query)('fromDate')),
    __param(2, (0, common_1.Query)('toDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], ReportingController.prototype, "invoicing", null);
__decorate([
    (0, common_1.Get)('export/sales'),
    authorization_1.Can.Anyone(),
    (0, common_1.Header)('Content-Type', 'text/csv; charset=utf-8'),
    __param(0, (0, common_1.Query)('fromDate')),
    __param(1, (0, common_1.Query)('toDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ReportingController.prototype, "exportSales", null);
exports.ReportingController = ReportingController = __decorate([
    (0, common_1.Controller)('reporting'),
    __param(5, (0, common_2.Inject)(reporting_repository_js_1.REPORTING_REPOSITORY)),
    __metadata("design:paramtypes", [get_sales_dashboard_use_case_js_1.GetSalesDashboardUseCase,
        get_top_products_use_case_js_1.GetTopProductsUseCase,
        get_operator_performance_use_case_js_1.GetOperatorPerformanceUseCase,
        get_stock_report_use_case_js_1.GetStockReportUseCase,
        export_sales_csv_use_case_js_1.ExportSalesCsvUseCase, Object])
], ReportingController);
//# sourceMappingURL=reporting.controller.js.map