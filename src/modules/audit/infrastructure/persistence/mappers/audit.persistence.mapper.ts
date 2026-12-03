import { AuditEntry } from '../../../domain/entities/audit-entry.entity.js';

export interface AuditRow {
  id: string;
  companyId: string | null;
  userId: string | null;
  action: string;
  resource: string;
  details: unknown;
  createdAt: Date;
}

/** Mapper — linha da BD ↔ entidade de domínio. */
export class AuditPersistenceMapper {
  static toDomain(row: AuditRow): AuditEntry {
    return AuditEntry.rehydrate(
      {
        companyId: row.companyId,
        userId: row.userId,
        action: row.action,
        resource: row.resource,
        details: (row.details ?? {}) as Record<string, unknown>,
        createdAt: row.createdAt,
      },
      row.id,
    );
  }
}
