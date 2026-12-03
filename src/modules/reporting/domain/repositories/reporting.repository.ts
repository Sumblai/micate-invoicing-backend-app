export const REPORTING_REPOSITORY = 'REPORTING_REPOSITORY';

export interface PeriodFilter {
  readonly fromDate?: Date;
  readonly toDate?: Date;
}

export interface SalesDashboardResult {
  readonly totalSales: number;
  readonly saleCount: number;
  readonly averageTicket: number;
  readonly byPaymentMethod: Array<{ method: string; total: number; count: number }>;
}

export interface TopProductRow {
  readonly productCode: string;
  readonly description: string;
  readonly quantitySold: number;
  readonly totalAmount: number;
}

export interface OperatorPerformanceRow {
  readonly operatorId: string;
  readonly saleCount: number;
  readonly totalSales: number;
  readonly averageTicket: number;
}

export interface StockReportRow {
  readonly productCode: string;
  readonly productName: string;
  readonly quantity: number;
  readonly minQuantity: number;
  readonly purchasePrice: number;
  readonly stockValue: number;
  readonly belowMinimum: boolean;
}

export interface InvoicingReportRow {
  readonly documentType: string;
  readonly count: number;
  readonly grossTotal: number;
  readonly taxPayable: number;
}

export interface SalesExportRow {
  readonly saleNumber: number;
  readonly date: string;
  readonly operatorId: string;
  readonly paymentMethod: string;
  readonly total: number;
  readonly status: string;
}

/**
 * Porta de leitura para relatórios (read models agregados).
 * Implementada na infraestrutura com queries de agregação do Prisma.
 */
export interface ReportingRepository {
  /** Todos os métodos são escopos por empresa (isolamento multi-tenant). */
  salesDashboard(companyId: string, filter: PeriodFilter): Promise<SalesDashboardResult>;
  topProducts(companyId: string, filter: PeriodFilter, limit: number): Promise<TopProductRow[]>;
  operatorPerformance(companyId: string, filter: PeriodFilter): Promise<OperatorPerformanceRow[]>;
  stockReport(companyId: string): Promise<StockReportRow[]>;
  invoicingReport(companyId: string, filter: PeriodFilter): Promise<InvoicingReportRow[]>;
  salesExportRows(companyId: string, filter: PeriodFilter): Promise<SalesExportRow[]>;
}
