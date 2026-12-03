"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportingModule = void 0;
const common_1 = require("@nestjs/common");
const export_sales_csv_use_case_js_1 = require("./application/use-cases/export-sales-csv/export-sales-csv.use-case.js");
const get_operator_performance_use_case_js_1 = require("./application/use-cases/get-operator-performance/get-operator-performance.use-case.js");
const get_sales_dashboard_use_case_js_1 = require("./application/use-cases/get-sales-dashboard/get-sales-dashboard.use-case.js");
const get_stock_report_use_case_js_1 = require("./application/use-cases/get-stock-report/get-stock-report.use-case.js");
const get_top_products_use_case_js_1 = require("./application/use-cases/get-top-products/get-top-products.use-case.js");
const reporting_repository_js_1 = require("./domain/repositories/reporting.repository.js");
const reporting_repository_impl_js_1 = require("./infrastructure/persistence/reporting.repository.impl.js");
const reporting_controller_js_1 = require("./presentation/http/controllers/reporting.controller.js");
let ReportingModule = class ReportingModule {
};
exports.ReportingModule = ReportingModule;
exports.ReportingModule = ReportingModule = __decorate([
    (0, common_1.Module)({
        controllers: [reporting_controller_js_1.ReportingController],
        providers: [
            get_sales_dashboard_use_case_js_1.GetSalesDashboardUseCase,
            get_top_products_use_case_js_1.GetTopProductsUseCase,
            get_operator_performance_use_case_js_1.GetOperatorPerformanceUseCase,
            get_stock_report_use_case_js_1.GetStockReportUseCase,
            export_sales_csv_use_case_js_1.ExportSalesCsvUseCase,
            reporting_repository_impl_js_1.ReportingRepositoryImpl,
            { provide: reporting_repository_js_1.REPORTING_REPOSITORY, useExisting: reporting_repository_impl_js_1.ReportingRepositoryImpl },
        ],
        exports: [reporting_repository_js_1.REPORTING_REPOSITORY],
    })
], ReportingModule);
//# sourceMappingURL=reporting.module.js.map