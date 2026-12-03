import type { TransactionContext } from '../../../../core/application/ports/transaction-context.js';
import type { CashMovementKind } from '../enums/cash-movement-kind.enum.js';
import type { CashRegister } from '../entities/cash-register.entity.js';

export const CASH_REGISTER_REPOSITORY = 'CASH_REGISTER_REPOSITORY';
export const CASH_MOVEMENT_REPOSITORY = 'CASH_MOVEMENT_REPOSITORY';

/** Movimento financeiro (imutável — histórico). */
export interface CashMovementProps {
  companyId: string;
  registerId: string | null;
  kind: CashMovementKind;
  amount: number;
  description: string;
  referenceId: string | null;
  userId: string | null;
  createdAt: Date;
}

export class CashMovement {
  private constructor(
    private readonly props: CashMovementProps,
    private readonly _id: string,
  ) {}

  static create(input: {
    id: string;
    companyId: string;
    registerId: string | null;
    kind: CashMovementKind;
    amount: number;
    description: string;
    referenceId?: string | null;
    userId?: string | null;
    createdAt?: Date;
  }): CashMovement {
    return new CashMovement(
      {
        companyId: input.companyId,
        registerId: input.registerId,
        kind: input.kind,
        amount: Math.round((input.amount + Number.EPSILON) * 100) / 100,
        description: input.description.trim(),
        referenceId: input.referenceId ?? null,
        userId: input.userId ?? null,
        createdAt: input.createdAt ?? new Date(),
      },
      input.id,
    );
  }

  static rehydrate(props: CashMovementProps, id: string): CashMovement {
    return new CashMovement(props, id);
  }

  get id(): string {
    return this._id;
  }

  get state(): Readonly<CashMovementProps> {
    return this.props;
  }
}

/** Porta do repositório de caixas. */
export interface CashRegisterRepository {
  findOpen(companyId: string): Promise<CashRegister | null>;
  findById(id: string, companyId: string): Promise<CashRegister | null>;
  save(register: CashRegister, ctx: TransactionContext): Promise<void>;
}

/** Porta do repositório de movimentos financeiros. */
export interface CashMovementRepository {
  save(movement: CashMovement, ctx: TransactionContext): Promise<void>;
  findRecent(companyId: string, limit: number, offset: number, kind?: string): Promise<CashMovement[]>;
  sumByKind(companyId: string, fromDate?: Date, toDate?: Date): Promise<
    Array<{ kind: string; total: number }>
  >;
}
