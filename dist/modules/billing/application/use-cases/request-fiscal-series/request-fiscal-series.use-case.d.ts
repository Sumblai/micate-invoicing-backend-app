import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { FindCompanyUseCase } from '../../../../company/application/use-cases/find-company/find-company.use-case.js';
import { type AgtGateway } from '../../interfaces/agt-gateway.interface.js';
import { FiscalSeries } from '../../../domain/entities/fiscal-series.entity.js';
import { type FiscalSeriesRepository } from '../../../domain/repositories/fiscal-document.repository.js';
import type { RequestFiscalSeriesInput } from './request-fiscal-series.input.js';
export interface RequestFiscalSeriesResult {
    readonly series: FiscalSeries;
    readonly fromAgt: boolean;
}
export declare class RequestFiscalSeriesUseCase implements UseCase<RequestFiscalSeriesInput, RequestFiscalSeriesResult> {
    private readonly series;
    private readonly agt;
    private readonly unitOfWork;
    private readonly ids;
    private readonly findCompany;
    private readonly context;
    private readonly logger;
    constructor(series: FiscalSeriesRepository, agt: AgtGateway, unitOfWork: UnitOfWorkPort, ids: IdGeneratorPort, findCompany: FindCompanyUseCase, context: AuthenticationContext);
    execute(input: RequestFiscalSeriesInput): Promise<RequestFiscalSeriesResult>;
}
