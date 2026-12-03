import type { Category } from '../../domain/entities/category.entity.js';
import type { CategoryResponse } from '../../presentation/http/dtos/responses/category.response.js';

/** Mapper — entidade Category → resposta da API. */
export class CategoryResponseMapper {
  static toResponse(category: Category): CategoryResponse {
    const state = category.state;
    return {
      id: category.id,
      name: state.name,
      description: state.description,
      createdAt: state.createdAt,
    };
  }

  static toResponseList(categories: Category[]): CategoryResponse[] {
    return categories.map((category) => this.toResponse(category));
  }
}
