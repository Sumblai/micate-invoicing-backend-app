import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import { type OperatorPerformanceRow, type ReportingRepository } from '../../../domain/repositories/reporting.repository.js';
import type { ReportPeriodInput } from '../get-sales-dashboard/report-period.input.js';
export declare class GetOperatorPerformanceUseCase implements UseCase<ReportPeriodInput, OperatorPerformanceRow[]> {
    private readonly reporting;
    private readonly context;
    constructor(reporting: ReportingRepository, context: AuthenticationContext);
    execute(input: ReportPeriodInput): Promise<OperatorPerformanceRow[]>;
}
