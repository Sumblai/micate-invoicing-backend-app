import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { AuditEntry } from '../../../domain/entities/audit-entry.entity.js';
import {
  AUDIT_REPOSITORY,
  type AuditRepository,
} from '../../../domain/repositories/audit.repository.js';
import type { QueryAuditInput } from './query-audit.input.js';

export interface QueryAuditResult {
  readonly items: AuditEntry[];
  readonly total: number;
  readonly page: number;
  readonly limit: number;
}

/** Use Case — consulta paginada do trilho de auditoria. */
@Injectable()
export class QueryAuditUseCase
  implements UseCase<QueryAuditInput, QueryAuditResult>
{
  constructor(
    @Inject(AUDIT_REPOSITORY) private readonly audit: AuditRepository,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: QueryAuditInput): Promise<QueryAuditResult> {
    const companyId = this.context.requireUser().companyId;
    const offset = (input.page - 1) * input.limit;
    const [items, total] = await Promise.all([
      this.audit.findRecent(companyId, input.limit, offset),
      this.audit.count(companyId),
    ]);
    return { items, total, page: input.page, limit: input.limit };
  }
}


