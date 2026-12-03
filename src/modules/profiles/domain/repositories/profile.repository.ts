import type { Profile } from '../entities/profile.entity.js';

export const PROFILE_REPOSITORY = 'PROFILE_REPOSITORY';

/** Porta do repositório de perfis — implementada na infraestrutura. */
export interface ProfileRepository {
  findById(id: string): Promise<Profile | null>;
  findByName(name: string): Promise<Profile | null>;
  findAll(): Promise<Profile[]>;
  save(profile: Profile): Promise<void>;
}
