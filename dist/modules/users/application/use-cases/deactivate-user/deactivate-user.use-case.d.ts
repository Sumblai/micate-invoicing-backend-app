import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import type { User } from '../../../domain/entities/user.entity.js';
import { type UserRepository } from '../../../domain/repositories/user.repository.js';
export declare class DeactivateUserUseCase implements UseCase<string, User> {
    private readonly users;
    private readonly context;
    private readonly unitOfWork;
    private readonly outbox;
    constructor(users: UserRepository, context: AuthenticationContext, unitOfWork: UnitOfWorkPort, outbox: OutboxPort);
    execute(id: string): Promise<User>;
}
