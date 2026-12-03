import { ActivateProductUseCase } from '../../../application/use-cases/activate-product/activate-product.use-case.js';
import { CreateProductUseCase } from '../../../application/use-cases/create-product/create-product.use-case.js';
import { DeactivateProductUseCase } from '../../../application/use-cases/deactivate-product/deactivate-product.use-case.js';
import { FindProductByIdUseCase } from '../../../application/use-cases/find-product-by-id/find-product-by-id.use-case.js';
import { ListProductsUseCase } from '../../../application/use-cases/list-products/list-products.use-case.js';
import { UpdateProductUseCase } from '../../../application/use-cases/update-product/update-product.use-case.js';
import { CreateProductDto } from '../dtos/requests/create-product.request.js';
import { ListProductsQueryDto } from '../dtos/requests/list-products.request.js';
import { UpdateProductDto } from '../dtos/requests/update-product.request.js';
import type { ProductListResponse, ProductResponse } from '../dtos/responses/product.response.js';
export declare class ProductsController {
    private readonly createProduct;
    private readonly listProducts;
    private readonly findProductById;
    private readonly updateProduct;
    private readonly activateProduct;
    private readonly deactivateProduct;
    constructor(createProduct: CreateProductUseCase, listProducts: ListProductsUseCase, findProductById: FindProductByIdUseCase, updateProduct: UpdateProductUseCase, activateProduct: ActivateProductUseCase, deactivateProduct: DeactivateProductUseCase);
    list(query: ListProductsQueryDto): Promise<ProductListResponse>;
    create(body: CreateProductDto): Promise<ProductResponse>;
    get(id: string): Promise<ProductResponse>;
    update(id: string, body: UpdateProductDto): Promise<ProductResponse>;
    activate(id: string): Promise<ProductResponse>;
    deactivate(id: string): Promise<ProductResponse>;
}
