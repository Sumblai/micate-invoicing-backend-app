import { Module } from '@nestjs/common';
import { ExportSalesCsvUseCase } from './application/use-cases/export-sales-csv/export-sales-csv.use-case.js';
import { GetOperatorPerformanceUseCase } from './application/use-cases/get-operator-performance/get-operator-performance.use-case.js';
import { GetSalesDashboardUseCase } from './application/use-cases/get-sales-dashboard/get-sales-dashboard.use-case.js';
import { GetStockReportUseCase } from './application/use-cases/get-stock-report/get-stock-report.use-case.js';
import { GetTopProductsUseCase } from './application/use-cases/get-top-products/get-top-products.use-case.js';
import { REPORTING_REPOSITORY } from './domain/repositories/reporting.repository.js';
import { ReportingRepositoryImpl } from './infrastructure/persistence/reporting.repository.impl.js';
import { ReportingController } from './presentation/http/controllers/reporting.controller.js';

/**
 * Módulo Reporting — dashboard e relatórios (Fase 8 do plano).
 *
 * Estrutura (Clean Architecture):
 * - domain/        → porta de leitura (read models agregados)
 * - application/   → use cases (dashboard, top products, operadores,
 *                    stock, exportação CSV)
 * - infrastructure/→ queries de agregação do Prisma
 * - presentation/  → http/ (controller com filtros de período)
 */
@Module({
  controllers: [ReportingController],
  providers: [
    // Use cases
    GetSalesDashboardUseCase,
    GetTopProductsUseCase,
    GetOperatorPerformanceUseCase,
    GetStockReportUseCase,
    ExportSalesCsvUseCase,
    // Infraestrutura
    ReportingRepositoryImpl,
    { provide: REPORTING_REPOSITORY, useExisting: ReportingRepositoryImpl },
  ],
  exports: [REPORTING_REPOSITORY],
})
export class ReportingModule {}
