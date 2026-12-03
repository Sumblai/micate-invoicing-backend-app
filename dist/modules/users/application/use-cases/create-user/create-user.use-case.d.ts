import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { FindProfileByIdUseCase } from '../../../../profiles/application/use-cases/find-profile-by-id/find-profile-by-id.use-case.js';
import { UserDomainService } from '../../../domain/services/user-domain.service.js';
import { User } from '../../../domain/entities/user.entity.js';
import { type UserRepository } from '../../../domain/repositories/user.repository.js';
import { type PasswordHasherPort } from '../../interfaces/password-hasher.interface.js';
import type { CreateUserInput } from './create-user.input.js';
export declare class CreateUserUseCase implements UseCase<CreateUserInput, User> {
    private readonly users;
    private readonly passwordHasher;
    private readonly unitOfWork;
    private readonly outbox;
    private readonly ids;
    private readonly userDomainService;
    private readonly findProfileById;
    private readonly context;
    constructor(users: UserRepository, passwordHasher: PasswordHasherPort, unitOfWork: UnitOfWorkPort, outbox: OutboxPort, ids: IdGeneratorPort, userDomainService: UserDomainService, findProfileById: FindProfileByIdUseCase, context: AuthenticationContext);
    execute(input: CreateUserInput): Promise<User>;
}
