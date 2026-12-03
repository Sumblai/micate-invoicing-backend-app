import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import type { AuditEntry } from '../../../domain/entities/audit-entry.entity.js';
import type { AuditRepository } from '../../../domain/repositories/audit.repository.js';
import { AuditPersistenceMapper } from '../mappers/audit.persistence.mapper.js';

/** Implementação Prisma do AuditRepository. */
@Injectable()
export class AuditRepositoryImpl implements AuditRepository {
  constructor(private readonly prisma: PrismaService) {}

  async insert(entry: AuditEntry): Promise<void> {
    const state = entry.state;
    await this.prisma.auditLog.create({
      data: {
        id: entry.id,
        companyId: state.companyId,
        userId: state.userId,
        action: state.action,
        resource: state.resource,
        details: state.details as unknown as object,
        createdAt: state.createdAt,
      },
    });
  }

  async findRecent(companyId: string, limit: number, offset: number): Promise<AuditEntry[]> {
    const rows = await this.prisma.auditLog.findMany({
      where: { companyId },
      orderBy: { createdAt: 'desc' },
      take: limit,
      skip: offset,
    });
    return rows.map((row) => AuditPersistenceMapper.toDomain(row));
  }

  count(companyId: string): Promise<number> {
    return this.prisma.auditLog.count({ where: { companyId } });
  }
}

