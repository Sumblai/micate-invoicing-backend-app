import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import { ID_GENERATOR_PORT } from '../../../../../core/application/ports/id-generator.port.js';
import { Profile } from '../../../domain/entities/profile.entity.js';
import { ProfileAlreadyExistsException } from '../../../domain/exceptions/profile-already-exists.exception.js';
import {
  PROFILE_REPOSITORY,
  type ProfileRepository,
} from '../../../domain/repositories/profile.repository.js';
import type { CreateProfileInput } from './create-profile.input.js';

/** Use Case — criar perfil de permissões (RBAC). */
@Injectable()
export class CreateProfileUseCase
  implements UseCase<CreateProfileInput, Profile>
{
  constructor(
    @Inject(PROFILE_REPOSITORY) private readonly profiles: ProfileRepository,
    @Inject(ID_GENERATOR_PORT) private readonly ids: IdGeneratorPort,
  ) {}

  async execute(input: CreateProfileInput): Promise<Profile> {
    const existing = await this.profiles.findByName(input.name.trim());
    if (existing) {
      throw new ProfileAlreadyExistsException(input.name.trim());
    }

    const profile = Profile.create({
      id: this.ids.generate(),
      name: input.name,
      description: input.description ?? null,
      permissions: input.permissions,
    });
    await this.profiles.save(profile);
    return profile;
  }
}



