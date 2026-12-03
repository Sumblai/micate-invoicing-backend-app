import { Injectable } from '@nestjs/common';
import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import { Prisma } from '../../../../../generated/prisma/client.js';
import type { ProductFilter } from '../../../application/interfaces/product-filter.interface.js';
import type { Product } from '../../../domain/entities/product.entity.js';
import type { ProductRepository } from '../../../domain/repositories/product.repository.js';
import { ProductPersistenceMapper } from '../mappers/product.persistence.mapper.js';

/** Implementação Prisma do ProductRepository. */
@Injectable()
export class ProductRepositoryImpl implements ProductRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string, companyId: string): Promise<Product | null> {
    const row = await this.prisma.product.findFirst({ where: { id, companyId } });
    return row ? ProductPersistenceMapper.toDomain(row) : null;
  }

  async findByCode(code: string, companyId: string): Promise<Product | null> {
    const row = await this.prisma.product.findFirst({ where: { code, companyId } });
    return row ? ProductPersistenceMapper.toDomain(row) : null;
  }

  async findByBarcode(barcode: string, companyId: string): Promise<Product | null> {
    const row = await this.prisma.product.findFirst({ where: { barcode, companyId } });
    return row ? ProductPersistenceMapper.toDomain(row) : null;
  }

  async findAll(companyId: string, filter?: ProductFilter): Promise<Product[]> {
    const rows = await this.prisma.product.findMany({
      where: {
        companyId,
        ...(filter?.active !== undefined ? { active: filter.active } : {}),
        ...(filter?.categoryId ? { categoryId: filter.categoryId } : {}),
        ...(filter?.productType ? { productType: filter.productType } : {}),
        ...(filter?.search
          ? {
              OR: [
                { name: { contains: filter.search, mode: 'insensitive' } },
                { code: { contains: filter.search, mode: 'insensitive' } },
                { barcode: { contains: filter.search, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      orderBy: { name: 'asc' },
    });
    return rows.map((row) => ProductPersistenceMapper.toDomain(row));
  }

  async save(product: Product, ctx: TransactionContext): Promise<void> {
    const tx = ctx.handle as Prisma.TransactionClient;
    const data = ProductPersistenceMapper.toPersistence(product);
    await tx.product.upsert({
      where: { id: product.id },
      create: { id: product.id, ...data, createdAt: product.state.createdAt },
      update: data,
    });
  }
}
