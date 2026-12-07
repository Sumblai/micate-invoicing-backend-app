import { forwardRef, Module } from '@nestjs/common';
import { CashModule } from '../cash/cash.module.js';
import { CatalogModule } from '../catalog/catalog.module.js';
import { StockModule } from '../stock/stock.module.js';
import { CancelSaleUseCase } from './application/use-cases/cancel-sale/cancel-sale.use-case.js';
import { FindSaleByIdUseCase } from './application/use-cases/find-sale-by-id/find-sale-by-id.use-case.js';
import { ListSalesUseCase } from './application/use-cases/list-sales/list-sales.use-case.js';
import { RegisterSaleUseCase } from './application/use-cases/register-sale/register-sale.use-case.js';
import { SALE_REPOSITORY } from './domain/repositories/sale.repository.js';
import { SaleRepositoryImpl } from './infrastructure/persistence/repositories/sale.repository.impl.js';
import { SalesController } from './presentation/http/controllers/sales.controller.js';
import { SalePolicy } from './presentation/http/policies/sale.policy.js';

/**
 * Módulo Sales — vendas do ponto de venda (POS).
 *
 * Estrutura (Clean Architecture):
 * - domain/        → entidade Sale (agregado com linhas), enums
 *                    (PaymentMethod, SaleStatus), VOs (Money, Discount,
 *                    LineQuantity), eventos (SaleRegistered, SaleCancelled),
 *                    portas, excepções
 * - application/   → use cases (register-sale, cancel-sale, find, list),
 *                    interfaces, mappers
 * - infrastructure/→ persistência Prisma (repositório + mapper)
 * - presentation/  → http/ (controller, dtos class-validator, policy)
 *
 * Dependências: CatalogModule (preços/descrições) e StockModule
 * (verificação de disponibilidade). O baixamento de stock é assíncrono
 * via evento SaleRegistered (SaleStockHandler no módulo stock).
 */
@Module({
  imports: [CatalogModule, forwardRef(() => StockModule), forwardRef(() => CashModule)],
  controllers: [SalesController],
  providers: [
    // Use cases
    RegisterSaleUseCase,
    FindSaleByIdUseCase,
    ListSalesUseCase,
    CancelSaleUseCase,
    // Infraestrutura
    SaleRepositoryImpl,
    { provide: SALE_REPOSITORY, useExisting: SaleRepositoryImpl },
    // Políticas
    SalePolicy,
  ],
  exports: [SALE_REPOSITORY, FindSaleByIdUseCase, ListSalesUseCase],
})
export class SalesModule {}
