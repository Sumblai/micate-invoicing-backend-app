import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import type { ProductFilter } from '../../../application/interfaces/product-filter.interface.js';
import type { Product } from '../../../domain/entities/product.entity.js';
import type { ProductRepository } from '../../../domain/repositories/product.repository.js';
export declare class ProductRepositoryImpl implements ProductRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findById(id: string, companyId: string): Promise<Product | null>;
    findByCode(code: string, companyId: string): Promise<Product | null>;
    findByBarcode(barcode: string, companyId: string): Promise<Product | null>;
    findAll(companyId: string, filter?: ProductFilter): Promise<Product[]>;
    save(product: Product, ctx: TransactionContext): Promise<void>;
}
