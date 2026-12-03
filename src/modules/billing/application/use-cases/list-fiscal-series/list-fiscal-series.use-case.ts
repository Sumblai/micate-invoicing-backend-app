import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { FiscalSeries } from '../../../domain/entities/fiscal-series.entity.js';
import {
  FISCAL_SERIES_REPOSITORY,
  type FiscalSeriesRepository,
} from '../../../domain/repositories/fiscal-document.repository.js';

/** Use Case — listar séries fiscais (usadas e não usadas — art. 24.º c)). */
@Injectable()
export class ListFiscalSeriesUseCase implements UseCase<void, FiscalSeries[]> {
  constructor(
    @Inject(FISCAL_SERIES_REPOSITORY)
    private readonly series: FiscalSeriesRepository,
    private readonly context: AuthenticationContext,
  ) {}

  execute(): Promise<FiscalSeries[]> {
    const companyId = this.context.requireUser().companyId;
    return this.series.findAll(companyId);
  }
}

