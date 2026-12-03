import { Injectable } from '@nestjs/common';
import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import { Prisma } from '../../../../../generated/prisma/client.js';
import type { Category } from '../../../domain/entities/category.entity.js';
import type { CategoryRepository } from '../../../domain/repositories/category.repository.js';
import { CategoryPersistenceMapper } from '../mappers/category.persistence.mapper.js';

/** Implementação Prisma do CategoryRepository. */
@Injectable()
export class CategoryRepositoryImpl implements CategoryRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string, companyId: string): Promise<Category | null> {
    const row = await this.prisma.category.findFirst({ where: { id, companyId } });
    return row ? CategoryPersistenceMapper.toDomain(row) : null;
  }

  async findByName(name: string, companyId: string): Promise<Category | null> {
    const row = await this.prisma.category.findFirst({ where: { name, companyId } });
    return row ? CategoryPersistenceMapper.toDomain(row) : null;
  }

  async findAll(companyId: string): Promise<Category[]> {
    const rows = await this.prisma.category.findMany({
      where: { companyId },
      orderBy: { name: 'asc' },
    });
    return rows.map((row) => CategoryPersistenceMapper.toDomain(row));
  }

  async save(category: Category, ctx: TransactionContext): Promise<void> {
    const tx = ctx.handle as Prisma.TransactionClient;
    const data = CategoryPersistenceMapper.toPersistence(category);
    await tx.category.upsert({
      where: { id: category.id },
      create: { id: category.id, ...data, createdAt: category.state.createdAt },
      update: data,
    });
  }
}
