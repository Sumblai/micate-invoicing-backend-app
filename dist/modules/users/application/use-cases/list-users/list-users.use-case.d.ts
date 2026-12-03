import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { User } from '../../../domain/entities/user.entity.js';
import type { UserFilter } from '../../interfaces/user-filter.interface.js';
import { type UserRepository } from '../../../domain/repositories/user.repository.js';
export declare class ListUsersUseCase implements UseCase<UserFilter, User[]> {
    private readonly users;
    private readonly context;
    constructor(users: UserRepository, context: AuthenticationContext);
    execute(filter?: UserFilter): Promise<User[]>;
}
