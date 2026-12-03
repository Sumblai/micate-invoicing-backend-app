import type { Category } from '../../domain/entities/category.entity.js';
import type { CategoryResponse } from '../../presentation/http/dtos/responses/category.response.js';
export declare class CategoryResponseMapper {
    static toResponse(category: Category): CategoryResponse;
    static toResponseList(categories: Category[]): CategoryResponse[];
}
