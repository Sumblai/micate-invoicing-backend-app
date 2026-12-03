import { Module } from '@nestjs/common';
import { CreateProfileUseCase } from './application/use-cases/create-profile/create-profile.use-case.js';
import { FindProfileByIdUseCase } from './application/use-cases/find-profile-by-id/find-profile-by-id.use-case.js';
import { ListProfilesUseCase } from './application/use-cases/list-profiles/list-profiles.use-case.js';
import { PROFILE_REPOSITORY } from './domain/repositories/profile.repository.js';
import { ProfileRepositoryImpl } from './infrastructure/persistence/repositories/profile.repository.impl.js';
import { ProfilesController } from './presentation/http/controllers/profiles.controller.js';
import { ProfilePolicy } from './presentation/http/policies/profile.policy.js';

/**
 * Módulo Profiles — perfis de permissões (RBAC).
 *
 * Estrutura (Clean Architecture):
 * - domain/        → entidade Profile, VO ProfileName, portas, excepções
 * - application/   → use cases (um por pasta, com *.input.ts)
 * - infrastructure/→ persistência Prisma (repositório + mapper)
 * - presentation/  → http/ (controllers, dtos requests/responses, policies)
 */
@Module({
  controllers: [ProfilesController],
  providers: [
    // Use cases
    CreateProfileUseCase,
    ListProfilesUseCase,
    FindProfileByIdUseCase,
    // Infraestrutura
    ProfileRepositoryImpl,
    { provide: PROFILE_REPOSITORY, useExisting: ProfileRepositoryImpl },
    // Políticas
    ProfilePolicy,
  ],
  exports: [
    PROFILE_REPOSITORY,
    CreateProfileUseCase,
    ListProfilesUseCase,
    FindProfileByIdUseCase,
    ProfilePolicy,
  ],
})
export class ProfilesModule {}
