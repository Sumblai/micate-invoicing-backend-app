import { Module } from '@nestjs/common';
import { AuditModule } from '../audit/audit.module.js';
import { CompanyModule } from '../company/company.module.js';
import { ProfilesModule } from '../profiles/profiles.module.js';
import { UsersModule } from '../users/users.module.js';
import { RegisterCompanyUseCase } from './application/use-cases/register-company/register-company.use-case.js';
import { RequestPasswordResetUseCase } from './application/use-cases/request-password-reset/request-password-reset.use-case.js';
import { ResetPasswordUseCase } from './application/use-cases/reset-password/reset-password.use-case.js';
import { SignInUseCase } from './application/use-cases/sign-in/sign-in.use-case.js';
import { PASSWORD_RESET_TOKEN_REPOSITORY } from './domain/repositories/password-reset-token.repository.js';
import { PasswordResetTokenRepositoryImpl } from './infrastructure/persistence/repositories/password-reset-token.repository.impl.js';
import { JwtAuth } from './infrastructure/services/jwt-auth.provider.js';
import { AuthController } from './presentation/http/controllers/auth.controller.js';

/**
 * Módulo Auth — autenticação e recuperação de palavra-passe.
 *
 * Estrutura (Clean Architecture):
 * - domain/        → entidade PasswordResetToken, portas, excepções
 * - application/   → use cases (sign-in, request/reset password), mappers
 * - infrastructure/→ persistência Prisma + JwtAuth (Bearer provider)
 * - presentation/  → http/ (controller, dtos requests/responses)
 *
 * Dependências: UsersModule (credenciais + hashing) e AuditModule (trilho).
 */
@Module({
  imports: [UsersModule, CompanyModule, ProfilesModule, AuditModule],
  controllers: [AuthController],
  providers: [
    // Use cases
    SignInUseCase,
    RegisterCompanyUseCase,
    RequestPasswordResetUseCase,
    ResetPasswordUseCase,
    // Infraestrutura
    PasswordResetTokenRepositoryImpl,
    {
      provide: PASSWORD_RESET_TOKEN_REPOSITORY,
      useExisting: PasswordResetTokenRepositoryImpl,
    },
    JwtAuth,
  ],
  exports: [SignInUseCase],
})
export class AuthModule {}
