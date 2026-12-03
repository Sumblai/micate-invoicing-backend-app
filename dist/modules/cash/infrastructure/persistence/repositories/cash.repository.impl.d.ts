import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import { CashRegister } from '../../../domain/entities/cash-register.entity.js';
import { CashMovement, type CashMovementRepository, type CashRegisterRepository } from '../../../domain/repositories/cash.repository.js';
export declare class CashRegisterRepositoryImpl implements CashRegisterRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findOpen(companyId: string): Promise<CashRegister | null>;
    findById(id: string, companyId: string): Promise<CashRegister | null>;
    save(register: CashRegister, ctx: TransactionContext): Promise<void>;
    private toDomain;
}
export declare class CashMovementRepositoryImpl implements CashMovementRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    save(movement: CashMovement, ctx: TransactionContext): Promise<void>;
    findRecent(companyId: string, limit: number, offset: number, kind?: string): Promise<CashMovement[]>;
    sumByKind(companyId: string, fromDate?: Date, toDate?: Date): Promise<Array<{
        kind: string;
        total: number;
    }>>;
    private toDomain;
}
export declare const CashRegisterRepositoryProvider: {
    provide: string;
    useExisting: typeof CashRegisterRepositoryImpl;
};
export declare const CashMovementRepositoryProvider: {
    provide: string;
    useExisting: typeof CashMovementRepositoryImpl;
};
