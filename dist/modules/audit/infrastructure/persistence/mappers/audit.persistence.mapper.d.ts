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
export declare class AuditPersistenceMapper {
    static toDomain(row: AuditRow): AuditEntry;
}
