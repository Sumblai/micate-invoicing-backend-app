// Módulo Stock — API pública do módulo.
export { StockModule } from './stock.module.js';

// Domínio
export {
  StockItem,
  type StockItemProps,
} from './domain/entities/stock-item.entity.js';
export {
  StockMovement,
  type StockMovementProps,
} from './domain/entities/stock-movement.entity.js';
export {
  MovementType,
  INBOUND_TYPES,
  OUTBOUND_TYPES,
} from './domain/enums/movement-type.enum.js';
export { Quantity } from './domain/value-objects/quantity.vo.js';
export {
  StockMovementRegistered,
  StockLevelChanged,
  LowStockDetected,
} from './domain/events/stock.events.js';
export {
  STOCK_ITEM_REPOSITORY,
  type StockItemRepository,
} from './domain/repositories/stock-item.repository.js';
export {
  STOCK_MOVEMENT_REPOSITORY,
  type StockMovementRepository,
} from './domain/repositories/stock-movement.repository.js';
export { StockItemNotFoundException } from './domain/exceptions/stock-item-not-found.exception.js';
export { InsufficientStockException } from './domain/exceptions/insufficient-stock.exception.js';

// Application
export type { MovementFilter } from './application/interfaces/movement-filter.interface.js';
export type {
  StockItemView,
  StockMovementView,
} from './application/interfaces/stock-view.interface.js';
export { RegisterStockMovementUseCase } from './application/use-cases/register-stock-movement/register-stock-movement.use-case.js';
export type { RegisterStockMovementInput } from './application/use-cases/register-stock-movement/register-stock-movement.input.js';
export { AdjustStockUseCase } from './application/use-cases/adjust-stock/adjust-stock.use-case.js';
export type { AdjustStockInput } from './application/use-cases/adjust-stock/adjust-stock.input.js';
export { SetMinimumQuantityUseCase } from './application/use-cases/set-minimum-quantity/set-minimum-quantity.use-case.js';
export type { SetMinimumQuantityInput } from './application/use-cases/set-minimum-quantity/set-minimum-quantity.input.js';
export { ListStockItemsUseCase } from './application/use-cases/list-stock-items/list-stock-items.use-case.js';
export { ListStockMovementsUseCase } from './application/use-cases/list-stock-movements/list-stock-movements.use-case.js';
export type { ListStockMovementsInput } from './application/use-cases/list-stock-movements/list-stock-movements.input.js';

// Presentation
export { StockPolicy } from './presentation/http/policies/stock.policy.js';
export type {
  StockItemResponse,
  StockMovementResponse,
  StockMovementResultResponse,
} from './presentation/http/dtos/responses/stock.response.js';
