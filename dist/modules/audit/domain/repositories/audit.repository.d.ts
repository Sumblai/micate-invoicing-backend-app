import type { AuditEntry } from '../entities/audit-entry.entity.js';
export declare const AUDIT_REPOSITORY = "AUDIT_REPOSITORY";
export interface AuditRepository {
    insert(entry: AuditEntry): Promise<void>;
    findRecent(companyId: string, limit: number, offset: number): Promise<AuditEntry[]>;
    count(companyId: string): Promise<number>;
}
