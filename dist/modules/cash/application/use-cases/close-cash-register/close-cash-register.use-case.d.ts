import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import type { CashRegister } from '../../../domain/entities/cash-register.entity.js';
import { type CashMovementRepository, type CashRegisterRepository } from '../../../domain/repositories/cash.repository.js';
export interface CloseCashRegisterInput {
    readonly companyId?: string;
    readonly closedBy: string;
    readonly closingAmount: number;
}
export declare class CloseCashRegisterUseCase implements UseCase<CloseCashRegisterInput, CashRegister> {
    private readonly registers;
    private readonly movements;
    private readonly unitOfWork;
    private readonly outbox;
    private readonly context;
    constructor(registers: CashRegisterRepository, movements: CashMovementRepository, unitOfWork: UnitOfWorkPort, outbox: OutboxPort, context: AuthenticationContext);
    execute(input: CloseCashRegisterInput): Promise<CashRegister>;
}
