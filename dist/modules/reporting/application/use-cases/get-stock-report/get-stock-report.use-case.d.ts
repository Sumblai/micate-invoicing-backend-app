import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import { type ReportingRepository, type StockReportRow } from '../../../domain/repositories/reporting.repository.js';
export declare class GetStockReportUseCase implements UseCase<void, StockReportRow[]> {
    private readonly reporting;
    private readonly context;
    constructor(reporting: ReportingRepository, context: AuthenticationContext);
    execute(): Promise<StockReportRow[]>;
}
