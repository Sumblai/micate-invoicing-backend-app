import { PrismaService } from '../../../../../core/infrastructure/persistence/prisma.service.js';
import type { TransactionContext } from '../../../../../core/application/ports/transaction-context.js';
import type { User } from '../../../domain/entities/user.entity.js';
import type { UserCredentials, UserRepository } from '../../../domain/repositories/user.repository.js';
import type { AuthUser } from '../../../application/interfaces/auth-user.interface.js';
import type { UserFilter } from '../../../application/interfaces/user-filter.interface.js';
export declare class UserRepositoryImpl implements UserRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findById(id: string, companyId: string): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    findCredentials(email: string): Promise<UserCredentials | null>;
    findAuthUserById(id: string): Promise<AuthUser | null>;
    findAuthUserByEmail(email: string): Promise<AuthUser | null>;
    findAll(companyId: string, filter?: UserFilter): Promise<User[]>;
    save(user: User, ctx: TransactionContext): Promise<void>;
    updatePasswordHash(id: string, passwordHash: string): Promise<void>;
}
