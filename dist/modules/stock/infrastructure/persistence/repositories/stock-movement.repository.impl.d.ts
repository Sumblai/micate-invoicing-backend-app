import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import type { MovementFilter } from '../../../application/interfaces/movement-filter.interface.js';
import type { StockMovement } from '../../../domain/entities/stock-movement.entity.js';
import type { StockMovementRepository } from '../../../domain/repositories/stock-movement.repository.js';
export declare class StockMovementRepositoryImpl implements StockMovementRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    save(movement: StockMovement, ctx: TransactionContext): Promise<void>;
    findAll(companyId: string, filter?: MovementFilter): Promise<StockMovement[]>;
}
