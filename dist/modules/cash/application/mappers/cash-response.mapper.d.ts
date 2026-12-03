import type { CashRegister } from '../../domain/entities/cash-register.entity.js';
import type { CashMovement } from '../../domain/repositories/cash.repository.js';
import type { CashMovementResponse, CashRegisterResponse } from '../../presentation/http/dtos/responses/cash.response.js';
export declare class CashResponseMapper {
    static toRegisterResponse(register: CashRegister): CashRegisterResponse;
    static toMovementResponse(movement: CashMovement): CashMovementResponse;
    static toMovementResponseList(movements: CashMovement[]): CashMovementResponse[];
}
