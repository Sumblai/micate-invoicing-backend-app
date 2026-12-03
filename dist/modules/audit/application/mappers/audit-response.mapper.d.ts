import type { AuditEntry } from '../../domain/entities/audit-entry.entity.js';
import type { AuditEntryResponse } from '../../presentation/http/dtos/responses/audit-entry.response.js';
export declare class AuditResponseMapper {
    static toResponse(entry: AuditEntry): AuditEntryResponse;
    static toResponseList(entries: AuditEntry[]): AuditEntryResponse[];
}
