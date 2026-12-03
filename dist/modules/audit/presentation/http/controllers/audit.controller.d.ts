import { QueryAuditUseCase } from '../../../application/use-cases/query-audit/query-audit.use-case.js';
import { QueryAuditDto } from '../dtos/requests/query-audit.request.js';
import type { AuditListResponse } from '../dtos/responses/audit-entry.response.js';
export declare class AuditController {
    private readonly queryAudit;
    constructor(queryAudit: QueryAuditUseCase);
    query(query: QueryAuditDto): Promise<AuditListResponse>;
}
