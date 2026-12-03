import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import { CashMovementKind } from '../../../domain/enums/cash-movement-kind.enum.js';
import type { CashRegister } from '../../../domain/entities/cash-register.entity.js';
import {
  CashRegisterNotFoundException,
  InvalidCashMovementException,
} from '../../../domain/exceptions/cash.exceptions.js';
import {
  CASH_MOVEMENT_REPOSITORY,
  CASH_REGISTER_REPOSITORY,
  type CashMovementRepository,
  type CashRegisterRepository,
} from '../../../domain/repositories/cash.repository.js';

export interface CloseCashRegisterInput {
  /** Empresa (tenant) — fornecido pelo handler; no request vem do utilizador. */
  readonly companyId?: string;
  readonly closedBy: string;
  readonly closingAmount: number;
}

/**
 * Use Case — fecho de caixa (fim de turno).
 * Calcula o valor esperado (abertura + receitas + vendas − despesas − sangrias)
 * e regista a diferença face à contagem física.
 */
@Injectable()
export class CloseCashRegisterUseCase
  implements UseCase<CloseCashRegisterInput, CashRegister>
{
  constructor(
    @Inject(CASH_REGISTER_REPOSITORY)
    private readonly registers: CashRegisterRepository,
    @Inject(CASH_MOVEMENT_REPOSITORY)
    private readonly movements: CashMovementRepository,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: CloseCashRegisterInput): Promise<CashRegister> {
    const companyId = input.companyId ?? this.context.requireUser().companyId;
    const register = await this.registers.findOpen(companyId);
    if (!register) throw new CashRegisterNotFoundException();

    const sums = await this.movements.sumByKind(
      companyId,
      register.state.openedAt,
      new Date(),
    );
    const total = (kind: CashMovementKind): number =>
      sums.find((s) => s.kind === kind)?.total ?? 0;

    const expectedAmount =
      register.state.openingAmount.value +
      total(CashMovementKind.REVENUE) +
      total(CashMovementKind.CASH_IN) +
      total(CashMovementKind.SALE_IN) -
      total(CashMovementKind.EXPENSE) -
      total(CashMovementKind.CASH_OUT);

    if (input.closingAmount < 0) {
      throw new InvalidCashMovementException('A contagem de fecho é inválida');
    }

    register.close({
      closedBy: input.closedBy,
      closingAmount: input.closingAmount,
      expectedAmount,
    });

    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.registers.save(register, ctx);
      await this.outbox.record(register.pullDomainEvents(), ctx);
    });
    return register;
  }
}
