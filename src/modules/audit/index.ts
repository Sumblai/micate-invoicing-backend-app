// Módulo Audit — API pública do módulo.
export { AuditModule } from './audit.module.js';

// Domínio
export {
  AuditEntry,
  type AuditEntryProps,
} from './domain/entities/audit-entry.entity.js';
export {
  AUDIT_REPOSITORY,
  type AuditRepository,
} from './domain/repositories/audit.repository.js';

// Application
export { RecordAuditUseCase } from './application/use-cases/record-audit/record-audit.use-case.js';
export type { RecordAuditInput } from './application/use-cases/record-audit/record-audit.input.js';
export {
  QueryAuditUseCase,
  type QueryAuditResult,
} from './application/use-cases/query-audit/query-audit.use-case.js';
export type { QueryAuditInput } from './application/use-cases/query-audit/query-audit.input.js';
export { AuditResponseMapper } from './application/mappers/audit-response.mapper.js';

// Presentation
export { AuditPolicy } from './presentation/http/policies/audit.policy.js';
export type {
  AuditEntryResponse,
  AuditListResponse,
} from './presentation/http/dtos/responses/audit-entry.response.js';
