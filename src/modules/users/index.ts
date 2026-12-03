// Módulo Users — API pública do módulo.
export { UsersModule } from './users.module.js';

// Domínio
export { User, type UserProps } from './domain/entities/user.entity.js';
export { UserStatus } from './domain/enums/user-status.enum.js';
export { UserEmail } from './domain/value-objects/user-email.vo.js';
export { UserPassword } from './domain/value-objects/user-password.vo.js';
export {
  UserCreated,
  UserUpdated,
  PasswordChanged,
  type PasswordChangeOrigin,
} from './domain/events/user.events.js';
export {
  USER_REPOSITORY,
  type UserRepository,
  type UserCredentials,
} from './domain/repositories/user.repository.js';
export { UserDomainService } from './domain/services/user-domain.service.js';
export { UserNotFoundException } from './domain/exceptions/user-not-found.exception.js';
export { UserAlreadyExistsException } from './domain/exceptions/user-already-exists.exception.js';
export { InvalidUserException } from './domain/exceptions/invalid-user.exception.js';

// Application
export type { AuthUser, AuthUserProfile } from './application/interfaces/auth-user.interface.js';
export type { UserFilter } from './application/interfaces/user-filter.interface.js';
export {
  PASSWORD_HASHER_PORT,
  type PasswordHasherPort,
} from './application/interfaces/password-hasher.interface.js';
export { CreateUserUseCase } from './application/use-cases/create-user/create-user.use-case.js';
export type { CreateUserInput } from './application/use-cases/create-user/create-user.input.js';
export { UpdateUserUseCase } from './application/use-cases/update-user/update-user.use-case.js';
export type { UpdateUserInput, UpdateUserCommand } from './application/use-cases/update-user/update-user.input.js';
export { FindUserByIdUseCase } from './application/use-cases/find-user-by-id/find-user-by-id.use-case.js';
export { FindUserByEmailUseCase } from './application/use-cases/find-user-by-email/find-user-by-email.use-case.js';
export { ListUsersUseCase } from './application/use-cases/list-users/list-users.use-case.js';
export { ActivateUserUseCase } from './application/use-cases/activate-user/activate-user.use-case.js';
export { DeactivateUserUseCase } from './application/use-cases/deactivate-user/deactivate-user.use-case.js';
export { SetUserPasswordUseCase } from './application/use-cases/set-user-password/set-user-password.use-case.js';
export type { SetUserPasswordInput } from './application/use-cases/set-user-password/set-user-password.input.js';
export { UserResponseMapper } from './application/mappers/user-response.mapper.js';

// Presentation
export { UserPolicy } from './presentation/http/policies/user.policy.js';
export type { UserResponse } from './presentation/http/dtos/responses/user.response.js';
export type { UserListResponse } from './presentation/http/dtos/responses/user-list.response.js';
