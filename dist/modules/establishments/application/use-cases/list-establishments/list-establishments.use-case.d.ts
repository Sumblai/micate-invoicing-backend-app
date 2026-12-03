import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import { FindCompanyUseCase } from '../../../../company/application/use-cases/find-company/find-company.use-case.js';
import type { Establishment } from '../../../domain/entities/establishment.entity.js';
import { type EstablishmentRepository } from '../../../domain/repositories/establishment.repository.js';
export declare class ListEstablishmentsUseCase implements UseCase<void, Establishment[]> {
    private readonly establishments;
    private readonly findCompany;
    private readonly context;
    constructor(establishments: EstablishmentRepository, findCompany: FindCompanyUseCase, context: AuthenticationContext);
    execute(): Promise<Establishment[]>;
}
