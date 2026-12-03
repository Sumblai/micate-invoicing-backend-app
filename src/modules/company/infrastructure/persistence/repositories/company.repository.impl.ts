import { Injectable } from '@nestjs/common';
import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import { Prisma } from '../../../../../generated/prisma/client.js';
import type { Company } from '../../../domain/entities/company.entity.js';
import type { CompanyRepository } from '../../../domain/repositories/company.repository.js';
import { CompanyPersistenceMapper } from '../mappers/company.persistence.mapper.js';

/** Implementação Prisma do CompanyRepository (registo único da empresa). */
@Injectable()
export class CompanyRepositoryImpl implements CompanyRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(companyId: string): Promise<Company | null> {
    const row = await this.prisma.company.findUnique({ where: { id: companyId } });
    return row ? CompanyPersistenceMapper.toDomain(row) : null;
  }

  async findAny(): Promise<Company | null> {
    const row = await this.prisma.company.findFirst({
      orderBy: { createdAt: 'asc' },
    });
    return row ? CompanyPersistenceMapper.toDomain(row) : null;
  }

  async save(company: Company, ctx: TransactionContext): Promise<void> {
    const tx = ctx.handle as Prisma.TransactionClient;
    const data = CompanyPersistenceMapper.toPersistence(company);
    await tx.company.upsert({
      where: { id: company.id },
      create: { id: company.id, ...data, createdAt: company.state.createdAt },
      update: data,
    });
  }
}

