import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import { ID_GENERATOR_PORT } from '../../../../../core/application/ports/id-generator.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import { CashMovementKind } from '../../../domain/enums/cash-movement-kind.enum.js';
import { InvalidCashMovementException } from '../../../domain/exceptions/cash.exceptions.js';
import {
  CASH_MOVEMENT_REPOSITORY,
  CASH_REGISTER_REPOSITORY,
  CashMovement,
  type CashMovementRepository,
  type CashRegisterRepository,
} from '../../../domain/repositories/cash.repository.js';
import type { RegisterCashMovementInput } from './register-cash-movement.input.js';

/**
 * Use Case — registo de movimentação financeira (despesa, receita,
 * entrada de numerário ou sangria). As vendas entram automaticamente
 * via evento SaleRegistered (SaleCashHandler).
 */
@Injectable()
export class RegisterCashMovementUseCase
  implements UseCase<RegisterCashMovementInput, CashMovement>
{
  constructor(
    @Inject(CASH_REGISTER_REPOSITORY)
    private readonly registers: CashRegisterRepository,
    @Inject(CASH_MOVEMENT_REPOSITORY)
    private readonly movements: CashMovementRepository,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(ID_GENERATOR_PORT) private readonly ids: IdGeneratorPort,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: RegisterCashMovementInput): Promise<CashMovement> {
    const companyId = input.companyId ?? this.context.requireUser().companyId;
    const kind = input.kind as CashMovementKind;
    if (input.amount <= 0) {
      throw new InvalidCashMovementException('O valor tem de ser positivo');
    }
    if (!input.description.trim()) {
      throw new InvalidCashMovementException('A descrição é obrigatória');
    }

    const open = await this.registers.findOpen(companyId);
    if (!open && kind !== CashMovementKind.SALE_IN) {
      // vendas são registadas mesmo sem caixa aberto (histórico contabilístico)
      throw new InvalidCashMovementException(
        'Abra o caixa antes de registar movimentos',
      );
    }

    const movement = CashMovement.create({
      id: this.ids.generate(),
      companyId,
      registerId: open?.id ?? null,
      kind,
      amount: input.amount,
      description: input.description,
      referenceId: input.referenceId ?? null,
      userId: input.userId ?? null,
    });

    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.movements.save(movement, ctx);
    });
    return movement;
  }
}
