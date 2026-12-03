import type { UnitOfWorkPort } from '../../application/ports/unit-of-work.port.js';
import type { TransactionContext } from '../../application/ports/transaction-context.js';
import { PrismaService } from './prisma.service.js';
export declare class UnitOfWork implements UnitOfWorkPort {
    private readonly prisma;
    constructor(prisma: PrismaService);
    runInTransaction<T>(work: (ctx: TransactionContext) => Promise<T>): Promise<T>;
}
