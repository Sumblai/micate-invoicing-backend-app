import { StreamableFile } from '@nestjs/common';
import { ExportSalesCsvUseCase } from '../../../application/use-cases/export-sales-csv/export-sales-csv.use-case.js';
import { GetOperatorPerformanceUseCase } from '../../../application/use-cases/get-operator-performance/get-operator-performance.use-case.js';
import { GetSalesDashboardUseCase } from '../../../application/use-cases/get-sales-dashboard/get-sales-dashboard.use-case.js';
import { GetStockReportUseCase } from '../../../application/use-cases/get-stock-report/get-stock-report.use-case.js';
import { GetTopProductsUseCase } from '../../../application/use-cases/get-top-products/get-top-products.use-case.js';
import { type ReportingRepository } from '../../../domain/repositories/reporting.repository.js';
import type { AuthUser } from '../../../../users/application/interfaces/auth-user.interface.js';
export declare class ReportingController {
    private readonly salesDashboard;
    private readonly topProducts;
    private readonly operatorPerformance;
    private readonly stockReport;
    private readonly exportSalesCsv;
    private readonly reporting;
    constructor(salesDashboard: GetSalesDashboardUseCase, topProducts: GetTopProductsUseCase, operatorPerformance: GetOperatorPerformanceUseCase, stockReport: GetStockReportUseCase, exportSalesCsv: ExportSalesCsvUseCase, reporting: ReportingRepository);
    sales(fromDate?: string, toDate?: string): Promise<import("../../../domain/repositories/reporting.repository.js").SalesDashboardResult>;
    topProductsList(fromDate?: string, toDate?: string, limit?: string): Promise<import("../../../domain/repositories/reporting.repository.js").TopProductRow[]>;
    operators(fromDate?: string, toDate?: string): Promise<import("../../../domain/repositories/reporting.repository.js").OperatorPerformanceRow[]>;
    stock(): Promise<import("../../../domain/repositories/reporting.repository.js").StockReportRow[]>;
    invoicing(user: AuthUser, fromDate?: string, toDate?: string): Promise<import("../../../domain/repositories/reporting.repository.js").InvoicingReportRow[]>;
    exportSales(fromDate?: string, toDate?: string): Promise<StreamableFile>;
    private period;
}
