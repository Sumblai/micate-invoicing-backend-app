import { BaseDomainEvent } from '../../../../core/domain/domain-event.js';
import type { MovementType } from '../enums/movement-type.enum.js';

export class StockMovementRegistered extends BaseDomainEvent<{
  productId: string;
  type: MovementType;
  quantity: number;
  resultingQuantity: number;
}> {
  readonly eventName = 'StockMovementRegistered';
  readonly aggregateType = 'StockItem';

  constructor(
    readonly aggregateId: string,
    readonly payload: {
      productId: string;
      type: MovementType;
      quantity: number;
      resultingQuantity: number;
    },
  ) {
    super();
  }
}

export class StockLevelChanged extends BaseDomainEvent<{
  productId: string;
  quantity: number;
}> {
  readonly eventName = 'StockLevelChanged';
  readonly aggregateType = 'StockItem';

  constructor(
    readonly aggregateId: string,
    readonly payload: { productId: string; quantity: number },
  ) {
    super();
  }
}

export class LowStockDetected extends BaseDomainEvent<{
  productId: string;
  quantity: number;
  minQuantity: number;
}> {
  readonly eventName = 'LowStockDetected';
  readonly aggregateType = 'StockItem';

  constructor(
    readonly aggregateId: string,
    readonly payload: { productId: string; quantity: number; minQuantity: number },
  ) {
    super();
  }
}
