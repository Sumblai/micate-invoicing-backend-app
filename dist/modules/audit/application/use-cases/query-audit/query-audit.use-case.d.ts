import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { AuditEntry } from '../../../domain/entities/audit-entry.entity.js';
import { type AuditRepository } from '../../../domain/repositories/audit.repository.js';
import type { QueryAuditInput } from './query-audit.input.js';
export interface QueryAuditResult {
    readonly items: AuditEntry[];
    readonly total: number;
    readonly page: number;
    readonly limit: number;
}
export declare class QueryAuditUseCase implements UseCase<QueryAuditInput, QueryAuditResult> {
    private readonly audit;
    private readonly context;
    constructor(audit: AuditRepository, context: AuthenticationContext);
    execute(input: QueryAuditInput): Promise<QueryAuditResult>;
}
