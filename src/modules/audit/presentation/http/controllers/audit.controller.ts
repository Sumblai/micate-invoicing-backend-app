import { Controller, Get, Query } from '@nestjs/common';
import { Can } from '@nestjs/authorization';
import { AuditResponseMapper } from '../../../application/mappers/audit-response.mapper.js';
import { QueryAuditUseCase } from '../../../application/use-cases/query-audit/query-audit.use-case.js';
import { QueryAuditDto } from '../dtos/requests/query-audit.request.js';
import type { AuditListResponse } from '../dtos/responses/audit-entry.response.js';
import { AuditPolicy } from '../policies/audit.policy.js';

/** Trilho de auditoria — histórico de actividades (art. 22.º do DP 71/25). */
@Controller('audit')
export class AuditController {
  constructor(private readonly queryAudit: QueryAuditUseCase) {}

  @Get()
  @Can(AuditPolicy, 'view')
  async query(@Query() query: QueryAuditDto): Promise<AuditListResponse> {
    const result = await this.queryAudit.execute({
      page: query.page,
      limit: query.limit,
    });
    return {
      items: AuditResponseMapper.toResponseList(result.items),
      total: result.total,
      page: result.page,
      limit: result.limit,
    };
  }
}
