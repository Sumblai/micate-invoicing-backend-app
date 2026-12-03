import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import { type ReportingRepository } from '../../../domain/repositories/reporting.repository.js';
import type { ReportPeriodInput } from '../get-sales-dashboard/report-period.input.js';
export interface ExportCsvResult {
    readonly filename: string;
    readonly csv: string;
}
export declare class ExportSalesCsvUseCase implements UseCase<ReportPeriodInput, ExportCsvResult> {
    private readonly reporting;
    private readonly context;
    constructor(reporting: ReportingRepository, context: AuthenticationContext);
    execute(input: ReportPeriodInput): Promise<ExportCsvResult>;
}
