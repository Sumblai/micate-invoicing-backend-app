import { Module } from '@nestjs/common';
import { ConfigureCompanyUseCase } from './application/use-cases/configure-company/configure-company.use-case.js';
import { FindCompanyUseCase } from './application/use-cases/find-company/find-company.use-case.js';
import { COMPANY_REPOSITORY } from './domain/repositories/company.repository.js';
import { CompanyRepositoryImpl } from './infrastructure/persistence/repositories/company.repository.impl.js';
import { CompanyController } from './presentation/http/controllers/company.controller.js';
import { CompanyPolicy } from './presentation/http/policies/company.policy.js';

/**
 * Módulo Company — dados fiscais da empresa (registo único).
 *
 * Estrutura (Clean Architecture):
 * - domain/        → entidade Company (agregado), VO CompanyVatNumber,
 *                    eventos, portas, excepções
 * - application/   → use cases (configure-company, find-company), mappers
 * - infrastructure/→ persistência Prisma (repositório + mapper)
 * - presentation/  → http/ (controller, dtos, policy)
 */
@Module({
  controllers: [CompanyController],
  providers: [
    // Use cases
    ConfigureCompanyUseCase,
    FindCompanyUseCase,
    // Infraestrutura
    CompanyRepositoryImpl,
    { provide: COMPANY_REPOSITORY, useExisting: CompanyRepositoryImpl },
    // Políticas
    CompanyPolicy,
  ],
  exports: [
    COMPANY_REPOSITORY,
    FindCompanyUseCase,
    ConfigureCompanyUseCase,
    CompanyPolicy,
  ],
})
export class CompanyModule {}
