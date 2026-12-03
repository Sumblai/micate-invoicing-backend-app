import type { TransactionContext } from '../../../../core/application/ports/transaction-context.js';
import type { AuthUser } from '../../application/interfaces/auth-user.interface.js';
import type { UserFilter } from '../../application/interfaces/user-filter.interface.js';
import type { User } from '../entities/user.entity.js';

export const USER_REPOSITORY = 'USER_REPOSITORY';

/** Credenciais para verificação de login — o hash nunca sai daqui. */
export interface UserCredentials {
  readonly user: AuthUser;
  readonly passwordHash: string;
}

/**
 * Porta do repositório de utilizadores — implementada na infraestrutura.
 * As consultas são ESCOPO por empresa (isolamento multi-tenant); os
 * métodos de autenticação usam o email (globalmente único).
 */
export interface UserRepository {
  findById(id: string, companyId: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  findCredentials(email: string): Promise<UserCredentials | null>;
  findAuthUserById(id: string): Promise<AuthUser | null>;
  findAuthUserByEmail(email: string): Promise<AuthUser | null>;
  findAll(companyId: string, filter?: UserFilter): Promise<User[]>;
  save(user: User, ctx: TransactionContext): Promise<void>;
  updatePasswordHash(id: string, passwordHash: string): Promise<void>;
}
