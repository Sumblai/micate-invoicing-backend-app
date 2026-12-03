import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { Profile } from '../../../domain/entities/profile.entity.js';
import { ProfileNotFoundException } from '../../../domain/exceptions/profile-not-found.exception.js';
import {
  PROFILE_REPOSITORY,
  type ProfileRepository,
} from '../../../domain/repositories/profile.repository.js';

/** Use Case — obter um perfil pelo id. */
@Injectable()
export class FindProfileByIdUseCase implements UseCase<string, Profile> {
  constructor(
    @Inject(PROFILE_REPOSITORY) private readonly profiles: ProfileRepository,
  ) {}

  async execute(id: string): Promise<Profile> {
    const profile = await this.profiles.findById(id);
    if (!profile) throw new ProfileNotFoundException(id);
    return profile;
  }
}



