import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import { ID_GENERATOR_PORT } from '../../../../../core/application/ports/id-generator.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import { CashRegister } from '../../../domain/entities/cash-register.entity.js';
import { CashRegisterAlreadyOpenException } from '../../../domain/exceptions/cash.exceptions.js';
import {
  CASH_REGISTER_REPOSITORY,
  type CashRegisterRepository,
} from '../../../domain/repositories/cash.repository.js';

export interface OpenCashRegisterInput {
  /** Empresa (tenant) — fornecido pelo handler; no request vem do utilizador. */
  readonly companyId?: string;
  readonly openedBy: string;
  readonly openingAmount: number;
}

/** Use Case — abertura de caixa (início de turno da empresa autenticada). */
@Injectable()
export class OpenCashRegisterUseCase
  implements UseCase<OpenCashRegisterInput, CashRegister>
{
  constructor(
    @Inject(CASH_REGISTER_REPOSITORY)
    private readonly registers: CashRegisterRepository,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
    @Inject(ID_GENERATOR_PORT) private readonly ids: IdGeneratorPort,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: OpenCashRegisterInput): Promise<CashRegister> {
    const companyId = input.companyId ?? this.context.requireUser().companyId;
    const open = await this.registers.findOpen(companyId);
    if (open) throw new CashRegisterAlreadyOpenException();

    const register = CashRegister.open({
      id: this.ids.generate(),
      companyId,
      openedBy: input.openedBy,
      openingAmount: input.openingAmount,
    });

    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.registers.save(register, ctx);
      await this.outbox.record(register.pullDomainEvents(), ctx);
    });
    return register;
  }
}
