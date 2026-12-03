import { Module } from '@nestjs/common';
import { ProfilesModule } from '../profiles/profiles.module.js';
import { PASSWORD_HASHER_PORT } from './application/interfaces/password-hasher.interface.js';
import { ActivateUserUseCase } from './application/use-cases/activate-user/activate-user.use-case.js';
import { CreateUserUseCase } from './application/use-cases/create-user/create-user.use-case.js';
import { DeactivateUserUseCase } from './application/use-cases/deactivate-user/deactivate-user.use-case.js';
import { FindUserByEmailUseCase } from './application/use-cases/find-user-by-email/find-user-by-email.use-case.js';
import { FindUserByIdUseCase } from './application/use-cases/find-user-by-id/find-user-by-id.use-case.js';
import { ListUsersUseCase } from './application/use-cases/list-users/list-users.use-case.js';
import { SetUserPasswordUseCase } from './application/use-cases/set-user-password/set-user-password.use-case.js';
import { UpdateUserUseCase } from './application/use-cases/update-user/update-user.use-case.js';
import {
  USER_REPOSITORY,
} from './domain/repositories/user.repository.js';
import { UserDomainService } from './domain/services/user-domain.service.js';
import { PasswordHasherService } from './infrastructure/services/password-hasher.service.js';
import { UserRepositoryImpl } from './infrastructure/persistence/repositories/user.repository.impl.js';
import { UsersController } from './presentation/http/controllers/users.controller.js';
import { UserPolicy } from './presentation/http/policies/user.policy.js';

/**
 * Módulo Users — utilizadores do sistema (agregado User).
 *
 * Estrutura (Clean Architecture):
 * - domain/        → entidade User (agregado), VOs, enums, eventos, portas,
 *                    serviço de domínio e excepções
 * - application/   → use cases (um por pasta, com *.input.ts), interfaces,
 *                    mappers de resposta
 * - infrastructure/→ persistência Prisma (repositório + mapper) e serviços
 *                    (PasswordHasherService, BootstrapAdmin)
 * - presentation/  → http/ (controllers, dtos requests/responses, policies)
 */
@Module({
  imports: [ProfilesModule],
  controllers: [UsersController],
  providers: [
    // Use cases
    CreateUserUseCase,
    UpdateUserUseCase,
    FindUserByIdUseCase,
    FindUserByEmailUseCase,
    ListUsersUseCase,
    ActivateUserUseCase,
    DeactivateUserUseCase,
    SetUserPasswordUseCase,
    // Domínio
    UserDomainService,
    // Infraestrutura
    UserRepositoryImpl,
    { provide: USER_REPOSITORY, useExisting: UserRepositoryImpl },
    PasswordHasherService,
    { provide: PASSWORD_HASHER_PORT, useExisting: PasswordHasherService },
    // Políticas
    UserPolicy,
  ],
  exports: [
    USER_REPOSITORY,
    PASSWORD_HASHER_PORT,
    UserDomainService,
    CreateUserUseCase,
    FindUserByIdUseCase,
    FindUserByEmailUseCase,
    ListUsersUseCase,
    UserPolicy,
  ],
})
export class UsersModule {}
