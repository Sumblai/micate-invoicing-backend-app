import type { MovementType } from '../enums/movement-type.enum.js';
import { Quantity } from '../value-objects/quantity.vo.js';

export interface StockMovementProps {
  companyId: string;
  productId: string;
  type: MovementType;
  quantity: Quantity;
  reason: string | null;
  referenceId: string | null;
  userId: string | null;
  createdAt: Date;
}

/**
 * Entidade StockMovement — registo imutável de uma movimentação de stock
 * (histórico para auditoria e inventário — SAF-T).
 */
export class StockMovement {
  private constructor(
    private readonly props: StockMovementProps,
    private readonly _id: string,
  ) {}

  static create(input: {
    id: string;
    companyId: string;
    productId: string;
    type: MovementType;
    quantity: number;
    reason?: string | null;
    referenceId?: string | null;
    userId?: string | null;
    createdAt?: Date;
  }): StockMovement {
    return new StockMovement(
      {
        companyId: input.companyId,
        productId: input.productId,
        type: input.type,
        quantity: Quantity.positive(input.quantity),
        reason: input.reason ?? null,
        referenceId: input.referenceId ?? null,
        userId: input.userId ?? null,
        createdAt: input.createdAt ?? new Date(),
      },
      input.id,
    );
  }

  static rehydrate(props: StockMovementProps, id: string): StockMovement {
    return new StockMovement(props, id);
  }

  get id(): string {
    return this._id;
  }

  get state(): Readonly<StockMovementProps> {
    return this.props;
  }
}
