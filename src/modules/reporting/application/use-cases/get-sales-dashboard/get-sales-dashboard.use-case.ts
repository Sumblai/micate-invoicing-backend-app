import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import {
  REPORTING_REPOSITORY,
  type ReportingRepository,
  type SalesDashboardResult,
} from '../../../domain/repositories/reporting.repository.js';
import type { ReportPeriodInput } from '../get-sales-dashboard/report-period.input.js';

/** Use Case — dashboard de vendas (totais, contagem, ticket médio). */
@Injectable()
export class GetSalesDashboardUseCase
  implements UseCase<ReportPeriodInput, SalesDashboardResult>
{
  constructor(
    @Inject(REPORTING_REPOSITORY)
    private readonly reporting: ReportingRepository,
    private readonly context: AuthenticationContext,
  ) {}

  execute(input: ReportPeriodInput): Promise<SalesDashboardResult> {
    const companyId = this.context.requireUser().companyId;
    return this.reporting.salesDashboard(companyId, input);
  }
}

