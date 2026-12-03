import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import {
  CASH_MOVEMENT_REPOSITORY,
  CashMovement,
  type CashMovementRepository,
} from '../../../domain/repositories/cash.repository.js';

export interface ListCashMovementsInput {
  /** Empresa (tenant) — fornecido pelo handler; no request vem do utilizador. */
  readonly companyId?: string;
  readonly page?: number;
  readonly limit?: number;
  readonly kind?: string;
}

/** Use Case — histórico de movimentações financeiras da empresa. */
@Injectable()
export class ListCashMovementsUseCase
  implements UseCase<ListCashMovementsInput, CashMovement[]>
{
  constructor(
    @Inject(CASH_MOVEMENT_REPOSITORY)
    private readonly movements: CashMovementRepository,
    private readonly context: AuthenticationContext,
  ) {}

  execute(input: ListCashMovementsInput): Promise<CashMovement[]> {
    const companyId = input.companyId ?? this.context.requireUser().companyId;
    const limit = input.limit ?? 50;
    const offset = ((input.page ?? 1) - 1) * limit;
    return this.movements.findRecent(companyId, limit, offset, input.kind);
  }
}
