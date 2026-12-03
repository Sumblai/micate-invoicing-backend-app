import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import type { StockItem } from '../../../domain/entities/stock-item.entity.js';
import type { StockItemRepository } from '../../../domain/repositories/stock-item.repository.js';
export declare class StockItemRepositoryImpl implements StockItemRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findById(id: string, companyId: string): Promise<StockItem | null>;
    findByProductId(productId: string, companyId: string): Promise<StockItem | null>;
    findAll(companyId: string): Promise<StockItem[]>;
    save(item: StockItem, ctx: TransactionContext): Promise<void>;
}
