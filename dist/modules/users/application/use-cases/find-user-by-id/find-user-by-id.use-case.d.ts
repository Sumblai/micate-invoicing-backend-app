import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { User } from '../../../domain/entities/user.entity.js';
import { type UserRepository } from '../../../domain/repositories/user.repository.js';
export declare class FindUserByIdUseCase implements UseCase<string, User> {
    private readonly users;
    private readonly context;
    constructor(users: UserRepository, context: AuthenticationContext);
    execute(id: string): Promise<User>;
}
