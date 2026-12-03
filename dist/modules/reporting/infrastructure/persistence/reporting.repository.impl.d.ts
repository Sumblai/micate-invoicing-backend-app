import { PrismaService } from '../../../../core/infrastructure/persistence/prisma.service.js';
import type { InvoicingReportRow, OperatorPerformanceRow, PeriodFilter, ReportingRepository, SalesDashboardResult, SalesExportRow, StockReportRow, TopProductRow } from '../../domain/repositories/reporting.repository.js';
export declare class ReportingRepositoryImpl implements ReportingRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    salesDashboard(companyId: string, filter: PeriodFilter): Promise<SalesDashboardResult>;
    topProducts(companyId: string, filter: PeriodFilter, limit: number): Promise<TopProductRow[]>;
    operatorPerformance(companyId: string, filter: PeriodFilter): Promise<OperatorPerformanceRow[]>;
    stockReport(companyId: string): Promise<StockReportRow[]>;
    invoicingReport(companyId: string, filter: PeriodFilter): Promise<InvoicingReportRow[]>;
    salesExportRows(companyId: string, filter: PeriodFilter): Promise<SalesExportRow[]>;
    private completedWhere;
}
