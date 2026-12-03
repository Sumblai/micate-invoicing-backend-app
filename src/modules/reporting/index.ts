// Módulo Reporting — API pública do módulo.
export { ReportingModule } from './reporting.module.js';

// Domínio
export {
  REPORTING_REPOSITORY,
  type ReportingRepository,
  type PeriodFilter,
  type SalesDashboardResult,
  type TopProductRow,
  type OperatorPerformanceRow,
  type StockReportRow,
  type InvoicingReportRow,
  type SalesExportRow,
} from './domain/repositories/reporting.repository.js';

// Application
export { GetSalesDashboardUseCase } from './application/use-cases/get-sales-dashboard/get-sales-dashboard.use-case.js';
export { GetTopProductsUseCase } from './application/use-cases/get-top-products/get-top-products.use-case.js';
export { GetOperatorPerformanceUseCase } from './application/use-cases/get-operator-performance/get-operator-performance.use-case.js';
export { GetStockReportUseCase } from './application/use-cases/get-stock-report/get-stock-report.use-case.js';
export {
  ExportSalesCsvUseCase,
  type ExportCsvResult,
} from './application/use-cases/export-sales-csv/export-sales-csv.use-case.js';
export type { ReportPeriodInput } from './application/use-cases/get-sales-dashboard/report-period.input.js';
