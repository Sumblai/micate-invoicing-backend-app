import { Module } from '@nestjs/common';
import { QueryAuditUseCase } from './application/use-cases/query-audit/query-audit.use-case.js';
import { RecordAuditUseCase } from './application/use-cases/record-audit/record-audit.use-case.js';
import { AUDIT_REPOSITORY } from './domain/repositories/audit.repository.js';
import { AuditRepositoryImpl } from './infrastructure/persistence/repositories/audit.repository.impl.js';
import { AuditTrailHandler } from './infrastructure/services/audit-trail.handler.js';
import { AuditController } from './presentation/http/controllers/audit.controller.js';
import { AuditPolicy } from './presentation/http/policies/audit.policy.js';

/**
 * Módulo Audit — trilho de auditoria (histórico de actividades).
 *
 * Estrutura (Clean Architecture):
 * - domain/        → entidade AuditEntry, porta do repositório
 * - application/   → use cases (record-audit, query-audit), mappers
 * - infrastructure/→ persistência Prisma + AuditTrailHandler (event bus)
 * - presentation/  → http/ (controller, dtos, policy)
 */
@Module({
  controllers: [AuditController],
  providers: [
    // Use cases
    RecordAuditUseCase,
    QueryAuditUseCase,
    // Infraestrutura
    AuditRepositoryImpl,
    { provide: AUDIT_REPOSITORY, useExisting: AuditRepositoryImpl },
    AuditTrailHandler,
    // Políticas
    AuditPolicy,
  ],
  exports: [RecordAuditUseCase, QueryAuditUseCase, AUDIT_REPOSITORY],
})
export class AuditModule {}
