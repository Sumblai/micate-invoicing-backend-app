import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { FiscalSeries } from '../../../domain/entities/fiscal-series.entity.js';
import { type FiscalSeriesRepository } from '../../../domain/repositories/fiscal-document.repository.js';
export declare class ListFiscalSeriesUseCase implements UseCase<void, FiscalSeries[]> {
    private readonly series;
    private readonly context;
    constructor(series: FiscalSeriesRepository, context: AuthenticationContext);
    execute(): Promise<FiscalSeries[]>;
}
