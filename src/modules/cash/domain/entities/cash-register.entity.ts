import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';
import { ValueObject } from '../../../../core/domain/value-object.base.js';
import {
  CashRegisterClosed,
  CashRegisterOpened,
} from '../events/cash.events.js';
import {
  CashRegisterAlreadyOpenException,
  CashRegisterNotOpenException,
} from '../exceptions/cash.exceptions.js';
import { CashRegisterStatus } from '../enums/cash-movement-kind.enum.js';

/** Value Object — valor monetário do caixa (≥ 0, 2 casas decimais). */
export class CashAmount extends ValueObject<{ value: number }> {
  private constructor(value: number) {
    super({ value });
  }

  static of(raw: number): CashAmount {
    if (!Number.isFinite(raw) || raw < 0) {
      throw new Error(`Valor de caixa inválido: ${raw}`);
    }
    return new CashAmount(Math.round((raw + Number.EPSILON) * 100) / 100);
  }

  get value(): number {
    return this.props.value;
  }
}

export interface CashRegisterProps {
  companyId: string;
  status: CashRegisterStatus;
  openedBy: string;
  openedAt: Date;
  openingAmount: CashAmount;
  closingAmount: CashAmount | null;
  closedAt: Date | null;
  closedBy: string | null;
}

/**
 * Entidade CashRegister (agregado) — caixa de turno.
 * Invariante: só existe um caixa OPEN por vez.
 */
export class CashRegister extends AggregateRoot {
  private constructor(
    private props: CashRegisterProps,
    private readonly _id: string,
  ) {
    super();
  }

  static open(input: {
    id: string;
    companyId: string;
    openedBy: string;
    openingAmount: number;
  }): CashRegister {
    const register = new CashRegister(
      {
        companyId: input.companyId,
        status: CashRegisterStatus.OPEN,
        openedBy: input.openedBy,
        openedAt: new Date(),
        openingAmount: CashAmount.of(input.openingAmount),
        closingAmount: null,
        closedAt: null,
        closedBy: null,
      },
      input.id,
    );
    register.raise(
      new CashRegisterOpened(input.id, {
        companyId: input.companyId,
        openedBy: input.openedBy,
        openingAmount: input.openingAmount,
      }),
    );
    return register;
  }

  static rehydrate(props: CashRegisterProps, id: string): CashRegister {
    return new CashRegister(props, id);
  }

  /** Fecho de caixa com contagem física. */
  close(input: {
    closedBy: string;
    closingAmount: number;
    expectedAmount: number;
  }): void {
    if (this.props.status === CashRegisterStatus.CLOSED) {
      throw new CashRegisterNotOpenException();
    }
    this.props.status = CashRegisterStatus.CLOSED;
    this.props.closingAmount = CashAmount.of(input.closingAmount);
    this.props.closedAt = new Date();
    this.props.closedBy = input.closedBy;
    this.raise(
      new CashRegisterClosed(this._id, {
        closedBy: input.closedBy,
        closingAmount: input.closingAmount,
        expectedAmount: input.expectedAmount,
      }),
    );
  }

  ensureOpen(): void {
    if (this.props.status !== CashRegisterStatus.OPEN) {
      throw new CashRegisterNotOpenException();
    }
  }

  get id(): string {
    return this._id;
  }

  get state(): Readonly<CashRegisterProps> {
    return this.props;
  }
}

export { CashRegisterAlreadyOpenException };
