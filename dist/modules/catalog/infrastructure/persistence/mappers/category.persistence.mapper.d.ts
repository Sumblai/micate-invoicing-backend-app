import { Category } from '../../../domain/entities/category.entity.js';
export interface CategoryRow {
    id: string;
    companyId: string;
    name: string;
    description: string | null;
    createdAt: Date;
}
export declare class CategoryPersistenceMapper {
    static toDomain(row: CategoryRow): Category;
    static toPersistence(category: Category): Omit<CategoryRow, 'id' | 'createdAt'>;
}
