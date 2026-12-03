import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import {
  REPORTING_REPOSITORY,
  type ReportingRepository,
  type StockReportRow,
} from '../../../domain/repositories/reporting.repository.js';

/** Use Case — relatório de stock (valorização e alertas de mínimo). */
@Injectable()
export class GetStockReportUseCase implements UseCase<void, StockReportRow[]> {
  constructor(
    @Inject(REPORTING_REPOSITORY)
    private readonly reporting: ReportingRepository,
    private readonly context: AuthenticationContext,
  ) {}

  execute(): Promise<StockReportRow[]> {
    const companyId = this.context.requireUser().companyId;
    return this.reporting.stockReport(companyId);
  }
}

