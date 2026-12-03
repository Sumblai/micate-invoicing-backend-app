import { Category } from '../../../domain/entities/category.entity.js';

export interface CategoryRow {
  id: string;
  companyId: string;
  name: string;
  description: string | null;
  createdAt: Date;
}

/** Mapper — linha da BD ↔ entidade de domínio. */
export class CategoryPersistenceMapper {
  static toDomain(row: CategoryRow): Category {
    return Category.rehydrate(
      {
        companyId: row.companyId,
        name: row.name,
        description: row.description,
        createdAt: row.createdAt,
      },
      row.id,
    );
  }

  static toPersistence(
    category: Category,
  ): Omit<CategoryRow, 'id' | 'createdAt'> {
    const state = category.state;
    return {
      companyId: state.companyId,
      name: state.name,
      description: state.description,
    };
  }
}
