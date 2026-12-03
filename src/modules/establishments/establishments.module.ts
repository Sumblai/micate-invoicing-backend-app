import { Module } from '@nestjs/common';
import { CompanyModule } from '../company/company.module.js';
import { ActivateEstablishmentUseCase } from './application/use-cases/activate-establishment/activate-establishment.use-case.js';
import { CreateEstablishmentUseCase } from './application/use-cases/create-establishment/create-establishment.use-case.js';
import { DeactivateEstablishmentUseCase } from './application/use-cases/deactivate-establishment/deactivate-establishment.use-case.js';
import { ListEstablishmentsUseCase } from './application/use-cases/list-establishments/list-establishments.use-case.js';
import { UpdateEstablishmentUseCase } from './application/use-cases/update-establishment/update-establishment.use-case.js';
import { ESTABLISHMENT_REPOSITORY } from './domain/repositories/establishment.repository.js';
import { EstablishmentRepositoryImpl } from './infrastructure/persistence/repositories/establishment.repository.impl.js';
import { EstablishmentsController } from './presentation/http/controllers/establishments.controller.js';

/**
 * Módulo Establishments — estabelecimentos registados na AGT.
 *
 * Estrutura (Clean Architecture):
 * - domain/        → entidade Establishment (agregado), VO EstablishmentCode,
 *                    eventos, portas, excepções
 * - application/   → use cases (create, update, list, activate, deactivate)
 * - infrastructure/→ persistência Prisma (repositório + mapper)
 * - presentation/  → http/ (controller, dtos) — usa o CompanyPolicy
 *
 * Dependência: CompanyModule (empresa a que pertencem os estabelecimentos).
 */
@Module({
  imports: [CompanyModule],
  controllers: [EstablishmentsController],
  providers: [
    // Use cases
    CreateEstablishmentUseCase,
    UpdateEstablishmentUseCase,
    ListEstablishmentsUseCase,
    ActivateEstablishmentUseCase,
    DeactivateEstablishmentUseCase,
    // Infraestrutura
    EstablishmentRepositoryImpl,
    {
      provide: ESTABLISHMENT_REPOSITORY,
      useExisting: EstablishmentRepositoryImpl,
    },
  ],
  exports: [ESTABLISHMENT_REPOSITORY, ListEstablishmentsUseCase],
})
export class EstablishmentsModule {}
