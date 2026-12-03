import type { TransactionContext } from '../../../../core/application/ports/transaction-context.js';
import type { Category } from '../entities/category.entity.js';
export declare const CATEGORY_REPOSITORY = "CATEGORY_REPOSITORY";
export interface CategoryRepository {
    findById(id: string, companyId: string): Promise<Category | null>;
    findByName(name: string, companyId: string): Promise<Category | null>;
    findAll(companyId: string): Promise<Category[]>;
    save(category: Category, ctx: TransactionContext): Promise<void>;
}
