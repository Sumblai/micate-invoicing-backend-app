import { forwardRef, Module } from '@nestjs/common';
import { CatalogModule } from '../catalog/catalog.module.js';
import { SalesModule } from '../sales/sales.module.js';
import { AdjustStockUseCase } from './application/use-cases/adjust-stock/adjust-stock.use-case.js';
import { ListStockItemsUseCase } from './application/use-cases/list-stock-items/list-stock-items.use-case.js';
import { ListStockMovementsUseCase } from './application/use-cases/list-stock-movements/list-stock-movements.use-case.js';
import { RegisterStockMovementUseCase } from './application/use-cases/register-stock-movement/register-stock-movement.use-case.js';
import { SetMinimumQuantityUseCase } from './application/use-cases/set-minimum-quantity/set-minimum-quantity.use-case.js';
import { STOCK_ITEM_REPOSITORY } from './domain/repositories/stock-item.repository.js';
import { STOCK_MOVEMENT_REPOSITORY } from './domain/repositories/stock-movement.repository.js';
import { StockItemRepositoryImpl } from './infrastructure/persistence/repositories/stock-item.repository.impl.js';
import { StockMovementRepositoryImpl } from './infrastructure/persistence/repositories/stock-movement.repository.impl.js';
import { SaleStockHandler } from './infrastructure/services/sale-stock.handler.js';
import { StockController } from './presentation/http/controllers/stock.controller.js';
import { StockPolicy } from './presentation/http/policies/stock.policy.js';

/**
 * Módulo Stock — movimentações, ajustes, inventário e alertas de stock.
 *
 * Estrutura (Clean Architecture):
 * - domain/        → entidades StockItem (agregado) e StockMovement,
 *                    enums (MovementType), VO Quantity, eventos
 *                    (StockMovementRegistered, LowStockDetected), portas,
 *                    excepções (InsufficientStock)
 * - application/   → use cases (register-stock-movement, adjust-stock,
 *                    set-minimum-quantity, list-*), interfaces, mappers
 * - infrastructure/→ persistência Prisma (repositórios + mappers)
 * - presentation/  → http/ (controller, dtos class-validator, policy)
 *
 * Dependências: CatalogModule (validação de produtos).
 */
@Module({
  imports: [CatalogModule, forwardRef(() => SalesModule)],
  controllers: [StockController],
  providers: [
    // Use cases
    RegisterStockMovementUseCase,
    AdjustStockUseCase,
    SetMinimumQuantityUseCase,
    ListStockItemsUseCase,
    ListStockMovementsUseCase,
    // Infraestrutura
    StockItemRepositoryImpl,
    StockMovementRepositoryImpl,
    { provide: STOCK_ITEM_REPOSITORY, useExisting: StockItemRepositoryImpl },
    {
      provide: STOCK_MOVEMENT_REPOSITORY,
      useExisting: StockMovementRepositoryImpl,
    },
    // Handlers orientados a eventos
    SaleStockHandler,
    // Políticas
    StockPolicy,
  ],
  exports: [
    STOCK_ITEM_REPOSITORY,
    STOCK_MOVEMENT_REPOSITORY,
    RegisterStockMovementUseCase,
    ListStockItemsUseCase,
    ListStockMovementsUseCase,
  ],
})
export class StockModule {}
