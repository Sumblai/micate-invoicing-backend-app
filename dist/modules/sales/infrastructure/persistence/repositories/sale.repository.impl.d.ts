import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import type { SaleFilter } from '../../../application/interfaces/sale-filter.interface.js';
import type { Sale } from '../../../domain/entities/sale.entity.js';
import type { SaleRepository } from '../../../domain/repositories/sale.repository.js';
export declare class SaleRepositoryImpl implements SaleRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findById(id: string, companyId: string): Promise<Sale | null>;
    findByNumber(number: number, companyId: string): Promise<Sale | null>;
    findAll(companyId: string, filter?: SaleFilter): Promise<Sale[]>;
    save(sale: Sale, ctx: TransactionContext): Promise<void>;
}
