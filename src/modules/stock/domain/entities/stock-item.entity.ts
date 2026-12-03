import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';
import {
  INBOUND_TYPES,
  OUTBOUND_TYPES,
  type MovementType,
} from '../enums/movement-type.enum.js';
import {
  LowStockDetected,
  StockLevelChanged,
  StockMovementRegistered,
} from '../events/stock.events.js';
import { InsufficientStockException } from '../exceptions/insufficient-stock.exception.js';
import { Quantity } from '../value-objects/quantity.vo.js';

export interface StockItemProps {
  companyId: string;
  productId: string;
  quantity: Quantity;
  minQuantity: Quantity;
  updatedAt: Date;
}

/**
 * Entidade StockItem (agregado) — posição de stock de um produto.
 *
 * Invariantes:
 * - o stock nunca fica negativo (saídas acima do disponível são bloqueadas);
 * - toda a alteração de nível gera eventos (StockLevelChanged e, quando
 *   aplicável, LowStockDetected para alertas de stock mínimo).
 */
export class StockItem extends AggregateRoot {
  private constructor(
    private props: StockItemProps,
    private readonly _id: string,
  ) {
    super();
  }

  static create(input: {
    id: string;
    companyId: string;
    productId: string;
    minQuantity?: number;
  }): StockItem {
    return new StockItem(
      {
        companyId: input.companyId,
        productId: input.productId,
        quantity: Quantity.of(0),
        minQuantity: Quantity.of(input.minQuantity ?? 0),
        updatedAt: new Date(),
      },
      input.id,
    );
  }

  static rehydrate(props: StockItemProps, id: string): StockItem {
    return new StockItem(props, id);
  }

  /**
   * Aplica uma movimentação (entrada/saída) e regista os eventos.
   * Devolve a quantidade resultante.
   */
  applyMovement(type: MovementType, quantity: Quantity): number {
    if (INBOUND_TYPES.has(type)) {
      this.setQuantity(this.props.quantity.value + quantity.value);
    } else if (OUTBOUND_TYPES.has(type)) {
      if (quantity.value > this.props.quantity.value) {
        throw new InsufficientStockException(
          this.props.productId,
          this.props.quantity.value,
          quantity.value,
        );
      }
      this.setQuantity(this.props.quantity.value - quantity.value);
    }
    this.raise(
      new StockMovementRegistered(this._id, {
        productId: this.props.productId,
        type,
        quantity: quantity.value,
        resultingQuantity: this.props.quantity.value,
      }),
    );
    return this.props.quantity.value;
  }

  /** Ajuste por contagem física — define o nível para o valor contado. */
  adjustTo(countedQuantity: Quantity): number {
    this.setQuantity(countedQuantity.value);
    return this.props.quantity.value;
  }

  setMinQuantity(minQuantity: Quantity): void {
    this.props.minQuantity = minQuantity;
    this.touch();
    this.raiseLowStockIfBelowMinimum();
  }

  private setQuantity(value: number): void {
    this.props.quantity = Quantity.of(value);
    this.touch();
    this.raise(
      new StockLevelChanged(this._id, {
        productId: this.props.productId,
        quantity: value,
      }),
    );
    this.raiseLowStockIfBelowMinimum();
  }

  private raiseLowStockIfBelowMinimum(): void {
    if (this.props.quantity.value <= this.props.minQuantity.value) {
      this.raise(
        new LowStockDetected(this._id, {
          productId: this.props.productId,
          quantity: this.props.quantity.value,
          minQuantity: this.props.minQuantity.value,
        }),
      );
    }
  }

  private touch(): void {
    this.props.updatedAt = new Date();
  }

  get id(): string {
    return this._id;
  }

  get state(): Readonly<StockItemProps> {
    return this.props;
  }
}
