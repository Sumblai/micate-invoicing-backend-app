import type { UseCase } from '../../../../../core/application/use-case.js';
import type { User } from '../../../domain/entities/user.entity.js';
import { type UserRepository } from '../../../domain/repositories/user.repository.js';
export declare class FindUserByEmailUseCase implements UseCase<string, User> {
    private readonly users;
    constructor(users: UserRepository);
    execute(email: string): Promise<User>;
}
