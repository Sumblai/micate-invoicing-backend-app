import { Body, Controller, Get, Post } from '@nestjs/common';
import { Can } from '@nestjs/authorization';
import { CategoryResponseMapper } from '../../../application/mappers/category-response.mapper.js';
import { CreateCategoryUseCase } from '../../../application/use-cases/create-category/create-category.use-case.js';
import { ListCategoriesUseCase } from '../../../application/use-cases/list-categories/list-categories.use-case.js';
import { CreateCategoryDto } from '../dtos/requests/create-category.request.js';
import type { CategoryResponse } from '../dtos/responses/category.response.js';
import { CatalogPolicy } from '../policies/catalog.policy.js';

/** Categorias de produtos (consulta livre; alterações exigem catalog:manage). */
@Controller('categories')
export class CategoriesController {
  constructor(
    private readonly createCategory: CreateCategoryUseCase,
    private readonly listCategories: ListCategoriesUseCase,
  ) {}

  @Get()
  @Can.Anyone()
  async list(): Promise<CategoryResponse[]> {
    const categories = await this.listCategories.execute();
    return CategoryResponseMapper.toResponseList(categories);
  }

  @Post()
  @Can(CatalogPolicy, 'manage')
  async create(@Body() body: CreateCategoryDto): Promise<CategoryResponse> {
    const category = await this.createCategory.execute(body);
    return CategoryResponseMapper.toResponse(category);
  }
}
