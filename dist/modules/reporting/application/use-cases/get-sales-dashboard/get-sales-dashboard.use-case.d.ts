import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import { type ReportingRepository, type SalesDashboardResult } from '../../../domain/repositories/reporting.repository.js';
import type { ReportPeriodInput } from '../get-sales-dashboard/report-period.input.js';
export declare class GetSalesDashboardUseCase implements UseCase<ReportPeriodInput, SalesDashboardResult> {
    private readonly reporting;
    private readonly context;
    constructor(reporting: ReportingRepository, context: AuthenticationContext);
    execute(input: ReportPeriodInput): Promise<SalesDashboardResult>;
}
