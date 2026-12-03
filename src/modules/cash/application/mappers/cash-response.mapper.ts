import type { CashRegister } from '../../domain/entities/cash-register.entity.js';
import type { CashMovement } from '../../domain/repositories/cash.repository.js';
import type {
  CashMovementResponse,
  CashRegisterResponse,
} from '../../presentation/http/dtos/responses/cash.response.js';

/** Mapper — entidades de caixa → respostas da API. */
export class CashResponseMapper {
  static toRegisterResponse(
    register: CashRegister,
  ): CashRegisterResponse {
    const state = register.state;
    return {
      id: register.id,
      status: state.status,
      openedBy: state.openedBy,
      openedAt: state.openedAt,
      openingAmount: state.openingAmount.value,
      closingAmount: state.closingAmount?.value ?? null,
      closedAt: state.closedAt,
      closedBy: state.closedBy,
    };
  }

  static toMovementResponse(movement: CashMovement): CashMovementResponse {
    const state = movement.state;
    return {
      id: movement.id,
      registerId: state.registerId,
      kind: state.kind,
      amount: state.amount,
      description: state.description,
      referenceId: state.referenceId,
      userId: state.userId,
      createdAt: state.createdAt,
    };
  }

  static toMovementResponseList(
    movements: CashMovement[],
  ): CashMovementResponse[] {
    return movements.map((movement) => this.toMovementResponse(movement));
  }
}
