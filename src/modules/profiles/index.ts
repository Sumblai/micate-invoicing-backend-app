// Módulo Profiles — API pública do módulo.
export { ProfilesModule } from './profiles.module.js';

// Domínio
export { Profile } from './domain/entities/profile.entity.js';
export { ProfileName } from './domain/value-objects/profile-name.vo.js';
export {
  PROFILE_REPOSITORY,
  type ProfileRepository,
} from './domain/repositories/profile.repository.js';
export { ProfileNotFoundException } from './domain/exceptions/profile-not-found.exception.js';
export { ProfileAlreadyExistsException } from './domain/exceptions/profile-already-exists.exception.js';

// Application
export { CreateProfileUseCase } from './application/use-cases/create-profile/create-profile.use-case.js';
export type { CreateProfileInput } from './application/use-cases/create-profile/create-profile.input.js';
export { ListProfilesUseCase } from './application/use-cases/list-profiles/list-profiles.use-case.js';
export { FindProfileByIdUseCase } from './application/use-cases/find-profile-by-id/find-profile-by-id.use-case.js';
export { ProfileResponseMapper } from './application/mappers/profile-response.mapper.js';

// Presentation
export { ProfilePolicy } from './presentation/http/policies/profile.policy.js';
export type { ProfileResponse } from './presentation/http/dtos/responses/profile.response.js';
