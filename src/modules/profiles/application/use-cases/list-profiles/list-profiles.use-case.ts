import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { Profile } from '../../../domain/entities/profile.entity.js';
import {
  PROFILE_REPOSITORY,
  type ProfileRepository,
} from '../../../domain/repositories/profile.repository.js';

/** Use Case — listar perfis de permissões (RBAC). */
@Injectable()
export class ListProfilesUseCase implements UseCase<void, Profile[]> {
  constructor(
    @Inject(PROFILE_REPOSITORY) private readonly profiles: ProfileRepository,
  ) {}

  execute(): Promise<Profile[]> {
    return this.profiles.findAll();
  }
}



