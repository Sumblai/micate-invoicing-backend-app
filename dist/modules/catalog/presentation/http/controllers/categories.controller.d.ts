import { CreateCategoryUseCase } from '../../../application/use-cases/create-category/create-category.use-case.js';
import { ListCategoriesUseCase } from '../../../application/use-cases/list-categories/list-categories.use-case.js';
import { CreateCategoryDto } from '../dtos/requests/create-category.request.js';
import type { CategoryResponse } from '../dtos/responses/category.response.js';
export declare class CategoriesController {
    private readonly createCategory;
    private readonly listCategories;
    constructor(createCategory: CreateCategoryUseCase, listCategories: ListCategoriesUseCase);
    list(): Promise<CategoryResponse[]>;
    create(body: CreateCategoryDto): Promise<CategoryResponse>;
}
