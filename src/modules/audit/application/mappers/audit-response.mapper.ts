import type { AuditEntry } from '../../domain/entities/audit-entry.entity.js';
import type { AuditEntryResponse } from '../../presentation/http/dtos/responses/audit-entry.response.js';

/** Mapper — entidade AuditEntry → resposta da API. */
export class AuditResponseMapper {
  static toResponse(entry: AuditEntry): AuditEntryResponse {
    const state = entry.state;
    return {
      id: entry.id,
      userId: state.userId,
      action: state.action,
      resource: state.resource,
      details: state.details,
      createdAt: state.createdAt,
    };
  }

  static toResponseList(entries: AuditEntry[]): AuditEntryResponse[] {
    return entries.map((entry) => this.toResponse(entry));
  }
}
