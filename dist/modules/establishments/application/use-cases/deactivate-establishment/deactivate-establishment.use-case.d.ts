import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import type { Establishment } from '../../../domain/entities/establishment.entity.js';
import { type EstablishmentRepository } from '../../../domain/repositories/establishment.repository.js';
export declare class DeactivateEstablishmentUseCase implements UseCase<string, Establishment> {
    private readonly establishments;
    private readonly unitOfWork;
    private readonly outbox;
    private readonly context;
    constructor(establishments: EstablishmentRepository, unitOfWork: UnitOfWorkPort, outbox: OutboxPort, context: AuthenticationContext);
    execute(id: string): Promise<Establishment>;
}
