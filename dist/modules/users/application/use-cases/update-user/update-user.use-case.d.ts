import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { FindProfileByIdUseCase } from '../../../../profiles/application/use-cases/find-profile-by-id/find-profile-by-id.use-case.js';
import type { User } from '../../../domain/entities/user.entity.js';
import { type UserRepository } from '../../../domain/repositories/user.repository.js';
import type { UpdateUserCommand } from './update-user.input.js';
export declare class UpdateUserUseCase implements UseCase<UpdateUserCommand, User> {
    private readonly users;
    private readonly context;
    private readonly unitOfWork;
    private readonly outbox;
    private readonly findProfileById;
    constructor(users: UserRepository, context: AuthenticationContext, unitOfWork: UnitOfWorkPort, outbox: OutboxPort, findProfileById: FindProfileByIdUseCase);
    execute(command: UpdateUserCommand): Promise<User>;
}
