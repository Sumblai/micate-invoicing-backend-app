import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { CashMovement, type CashMovementRepository, type CashRegisterRepository } from '../../../domain/repositories/cash.repository.js';
import type { RegisterCashMovementInput } from './register-cash-movement.input.js';
export declare class RegisterCashMovementUseCase implements UseCase<RegisterCashMovementInput, CashMovement> {
    private readonly registers;
    private readonly movements;
    private readonly unitOfWork;
    private readonly ids;
    private readonly context;
    constructor(registers: CashRegisterRepository, movements: CashMovementRepository, unitOfWork: UnitOfWorkPort, ids: IdGeneratorPort, context: AuthenticationContext);
    execute(input: RegisterCashMovementInput): Promise<CashMovement>;
}
