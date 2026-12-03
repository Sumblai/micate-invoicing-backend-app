import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { FindCompanyUseCase } from '../../../../company/application/use-cases/find-company/find-company.use-case.js';
import { Establishment } from '../../../domain/entities/establishment.entity.js';
import { type EstablishmentRepository } from '../../../domain/repositories/establishment.repository.js';
import type { CreateEstablishmentInput } from './create-establishment.input.js';
export declare class CreateEstablishmentUseCase implements UseCase<CreateEstablishmentInput, Establishment> {
    private readonly establishments;
    private readonly unitOfWork;
    private readonly outbox;
    private readonly ids;
    private readonly findCompany;
    private readonly context;
    constructor(establishments: EstablishmentRepository, unitOfWork: UnitOfWorkPort, outbox: OutboxPort, ids: IdGeneratorPort, findCompany: FindCompanyUseCase, context: AuthenticationContext);
    execute(input: CreateEstablishmentInput): Promise<Establishment>;
}
