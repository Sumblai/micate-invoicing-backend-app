// Módulo Auth — API pública do módulo.
export { AuthModule } from './auth.module.js';

// Domínio
export {
  PasswordResetToken,
  RESET_TOKEN_TTL_MS,
  type PasswordResetTokenProps,
} from './domain/entities/password-reset-token.entity.js';
export {
  PASSWORD_RESET_TOKEN_REPOSITORY,
  type PasswordResetTokenRepository,
} from './domain/repositories/password-reset-token.repository.js';
export { InvalidCredentialsException } from './domain/exceptions/invalid-credentials.exception.js';
export { InvalidResetTokenException } from './domain/exceptions/invalid-reset-token.exception.js';

// Application
export { SignInUseCase, type SignInResult } from './application/use-cases/sign-in/sign-in.use-case.js';
export type { SignInInput } from './application/use-cases/sign-in/sign-in.input.js';
export {
  RequestPasswordResetUseCase,
  type RequestPasswordResetResult,
} from './application/use-cases/request-password-reset/request-password-reset.use-case.js';
export {
  ResetPasswordUseCase,
  type ResetPasswordResult,
} from './application/use-cases/reset-password/reset-password.use-case.js';
export { AuthResponseMapper } from './application/mappers/auth-response.mapper.js';

// Presentation
export type {
  AuthUserResponse,
  SignInResponse,
  PasswordResetResponse,
} from './presentation/http/dtos/responses/sign-in.response.js';
