import { Controller, Get, Header, Query, StreamableFile } from '@nestjs/common';
import { Can } from '@nestjs/authorization';
import { ExportSalesCsvUseCase } from '../../../application/use-cases/export-sales-csv/export-sales-csv.use-case.js';
import { GetOperatorPerformanceUseCase } from '../../../application/use-cases/get-operator-performance/get-operator-performance.use-case.js';
import { GetSalesDashboardUseCase } from '../../../application/use-cases/get-sales-dashboard/get-sales-dashboard.use-case.js';
import type { ReportPeriodInput } from '../../../application/use-cases/get-sales-dashboard/report-period.input.js';
import { GetStockReportUseCase } from '../../../application/use-cases/get-stock-report/get-stock-report.use-case.js';
import { GetTopProductsUseCase } from '../../../application/use-cases/get-top-products/get-top-products.use-case.js';
import {
  REPORTING_REPOSITORY,
  type ReportingRepository,
} from '../../../domain/repositories/reporting.repository.js';
import { Inject } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import type { AuthUser } from '../../../../users/application/interfaces/auth-user.interface.js';

/**
 * Dashboard e relatórios (Fase 8 do plano).
 * Filtros de período em todos os endpoints: `?fromDate=2026-01-01&toDate=2026-12-31`.
 */
@Controller('reporting')
export class ReportingController {
  constructor(
    private readonly salesDashboard: GetSalesDashboardUseCase,
    private readonly topProducts: GetTopProductsUseCase,
    private readonly operatorPerformance: GetOperatorPerformanceUseCase,
    private readonly stockReport: GetStockReportUseCase,
    private readonly exportSalesCsv: ExportSalesCsvUseCase,
    @Inject(REPORTING_REPOSITORY)
    private readonly reporting: ReportingRepository,
  ) {}

  /** Dashboard de vendas: totais, ticket médio e por método de pagamento. */
  @Get('sales')
  @Can.Anyone()
  sales(@Query('fromDate') fromDate?: string, @Query('toDate') toDate?: string) {
    return this.salesDashboard.execute(this.period(fromDate, toDate));
  }

  /** Produtos mais vendidos. */
  @Get('top-products')
  @Can.Anyone()
  topProductsList(
    @Query('fromDate') fromDate?: string,
    @Query('toDate') toDate?: string,
    @Query('limit') limit?: string,
  ) {
    return this.topProducts.execute({
      ...this.period(fromDate, toDate),
      limit: limit ? Number(limit) : undefined,
    });
  }

  /** Desempenho dos operadores. */
  @Get('operators')
  @Can.Anyone()
  operators(
    @Query('fromDate') fromDate?: string,
    @Query('toDate') toDate?: string,
  ) {
    return this.operatorPerformance.execute(this.period(fromDate, toDate));
  }

  /** Relatório de stock (valorização e mínimos). */
  @Get('stock')
  @Can.Anyone()
  stock() {
    return this.stockReport.execute();
  }

  /** Relatório de facturação por tipo de documento. */
  @Get('invoicing')
  @Can.Anyone()
  invoicing(
    @CurrentUser() user: AuthUser,
    @Query('fromDate') fromDate?: string,
    @Query('toDate') toDate?: string,
  ) {
    return this.reporting.invoicingReport(user.companyId, this.period(fromDate, toDate));
  }

  /** Exportação de vendas em CSV (abre no Excel). */
  @Get('export/sales')
  @Can.Anyone()
  @Header('Content-Type', 'text/csv; charset=utf-8')
  async exportSales(
    @Query('fromDate') fromDate?: string,
    @Query('toDate') toDate?: string,
  ): Promise<StreamableFile> {
    const result = await this.exportSalesCsv.execute(
      this.period(fromDate, toDate),
    );
    return new StreamableFile(Buffer.from(result.csv, 'utf8'), {
      type: 'text/csv; charset=utf-8',
      disposition: `attachment; filename="${result.filename}"`,
    });
  }

  private period(fromDate?: string, toDate?: string): ReportPeriodInput {
    return {
      fromDate: fromDate ? new Date(fromDate) : undefined,
      toDate: toDate ? new Date(toDate) : undefined,
    };
  }
}
