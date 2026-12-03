import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { CashRegister } from '../../../domain/entities/cash-register.entity.js';
import { type CashRegisterRepository } from '../../../domain/repositories/cash.repository.js';
export interface OpenCashRegisterInput {
    readonly companyId?: string;
    readonly openedBy: string;
    readonly openingAmount: number;
}
export declare class OpenCashRegisterUseCase implements UseCase<OpenCashRegisterInput, CashRegister> {
    private readonly registers;
    private readonly unitOfWork;
    private readonly outbox;
    private readonly ids;
    private readonly context;
    constructor(registers: CashRegisterRepository, unitOfWork: UnitOfWorkPort, outbox: OutboxPort, ids: IdGeneratorPort, context: AuthenticationContext);
    execute(input: OpenCashRegisterInput): Promise<CashRegister>;
}
