import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import type { Category } from '../../../domain/entities/category.entity.js';
import type { CategoryRepository } from '../../../domain/repositories/category.repository.js';
export declare class CategoryRepositoryImpl implements CategoryRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findById(id: string, companyId: string): Promise<Category | null>;
    findByName(name: string, companyId: string): Promise<Category | null>;
    findAll(companyId: string): Promise<Category[]>;
    save(category: Category, ctx: TransactionContext): Promise<void>;
}
