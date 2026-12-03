import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { Can } from '@nestjs/authorization';
import { ProductResponseMapper } from '../../../application/mappers/product-response.mapper.js';
import { ActivateProductUseCase } from '../../../application/use-cases/activate-product/activate-product.use-case.js';
import { CreateProductUseCase } from '../../../application/use-cases/create-product/create-product.use-case.js';
import { DeactivateProductUseCase } from '../../../application/use-cases/deactivate-product/deactivate-product.use-case.js';
import { FindProductByIdUseCase } from '../../../application/use-cases/find-product-by-id/find-product-by-id.use-case.js';
import { ListProductsUseCase } from '../../../application/use-cases/list-products/list-products.use-case.js';
import { UpdateProductUseCase } from '../../../application/use-cases/update-product/update-product.use-case.js';
import { CreateProductDto } from '../dtos/requests/create-product.request.js';
import { ListProductsQueryDto } from '../dtos/requests/list-products.request.js';
import { UpdateProductDto } from '../dtos/requests/update-product.request.js';
import type {
  ProductListResponse,
  ProductResponse,
} from '../dtos/responses/product.response.js';
import { CatalogPolicy } from '../policies/catalog.policy.js';

/** Produtos do catálogo (consulta livre; alterações exigem catalog:manage). */
@Controller('products')
export class ProductsController {
  constructor(
    private readonly createProduct: CreateProductUseCase,
    private readonly listProducts: ListProductsUseCase,
    private readonly findProductById: FindProductByIdUseCase,
    private readonly updateProduct: UpdateProductUseCase,
    private readonly activateProduct: ActivateProductUseCase,
    private readonly deactivateProduct: DeactivateProductUseCase,
  ) {}

  @Get()
  @Can.Anyone()
  async list(@Query() query: ListProductsQueryDto): Promise<ProductListResponse> {
    const products = await this.listProducts.execute({
      search: query.search,
      categoryId: query.categoryId,
      productType: query.productType,
      active: query.active,
    });
    return {
      items: ProductResponseMapper.toResponseList(products),
      total: products.length,
    };
  }

  @Post()
  @Can(CatalogPolicy, 'manage')
  async create(@Body() body: CreateProductDto): Promise<ProductResponse> {
    const product = await this.createProduct.execute(body);
    return ProductResponseMapper.toResponse(product);
  }

  @Get(':id')
  @Can.Anyone()
  async get(@Param('id', ParseUUIDPipe) id: string): Promise<ProductResponse> {
    const product = await this.findProductById.execute({ id });
    return ProductResponseMapper.toResponse(product);
  }

  @Patch(':id')
  @Can(CatalogPolicy, 'manage')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateProductDto,
  ): Promise<ProductResponse> {
    const product = await this.updateProduct.execute({ id, changes: body });
    return ProductResponseMapper.toResponse(product);
  }

  @Post(':id/activate')
  @HttpCode(200)
  @Can(CatalogPolicy, 'manage')
  async activate(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ProductResponse> {
    const product = await this.activateProduct.execute(id);
    return ProductResponseMapper.toResponse(product);
  }

  @Post(':id/deactivate')
  @HttpCode(200)
  @Can(CatalogPolicy, 'manage')
  async deactivate(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ProductResponse> {
    const product = await this.deactivateProduct.execute(id);
    return ProductResponseMapper.toResponse(product);
  }
}
