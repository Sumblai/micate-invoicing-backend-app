import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import {
  REPORTING_REPOSITORY,
  type ReportingRepository,
  type TopProductRow,
} from '../../../domain/repositories/reporting.repository.js';
import type { ReportPeriodInput } from '../get-sales-dashboard/report-period.input.js';

/** Use Case — produtos mais vendidos (quantidade e valor). */
@Injectable()
export class GetTopProductsUseCase
  implements UseCase<ReportPeriodInput, TopProductRow[]>
{
  constructor(
    @Inject(REPORTING_REPOSITORY)
    private readonly reporting: ReportingRepository,
    private readonly context: AuthenticationContext,
  ) {}

  execute(input: ReportPeriodInput): Promise<TopProductRow[]> {
    const companyId = this.context.requireUser().companyId;
    return this.reporting.topProducts(companyId, input, input.limit ?? 10);
  }
}

