import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import {
  REPORTING_REPOSITORY,
  type OperatorPerformanceRow,
  type ReportingRepository,
} from '../../../domain/repositories/reporting.repository.js';
import type { ReportPeriodInput } from '../get-sales-dashboard/report-period.input.js';

/** Use Case — desempenho dos operadores (vendas por utilizador). */
@Injectable()
export class GetOperatorPerformanceUseCase
  implements UseCase<ReportPeriodInput, OperatorPerformanceRow[]>
{
  constructor(
    @Inject(REPORTING_REPOSITORY)
    private readonly reporting: ReportingRepository,
    private readonly context: AuthenticationContext,
  ) {}

  execute(input: ReportPeriodInput): Promise<OperatorPerformanceRow[]> {
    const companyId = this.context.requireUser().companyId;
    return this.reporting.operatorPerformance(companyId, input);
  }
}

