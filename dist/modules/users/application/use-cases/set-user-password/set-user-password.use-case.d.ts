import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { type UserRepository } from '../../../domain/repositories/user.repository.js';
import { type PasswordHasherPort } from '../../interfaces/password-hasher.interface.js';
import type { SetUserPasswordInput } from './set-user-password.input.js';
export declare class SetUserPasswordUseCase implements UseCase<SetUserPasswordInput, void> {
    private readonly users;
    private readonly context;
    private readonly passwordHasher;
    private readonly unitOfWork;
    private readonly outbox;
    constructor(users: UserRepository, context: AuthenticationContext, passwordHasher: PasswordHasherPort, unitOfWork: UnitOfWorkPort, outbox: OutboxPort);
    execute(input: SetUserPasswordInput): Promise<void>;
}
