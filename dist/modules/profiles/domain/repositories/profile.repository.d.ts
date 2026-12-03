import type { Profile } from '../entities/profile.entity.js';
export declare const PROFILE_REPOSITORY = "PROFILE_REPOSITORY";
export interface ProfileRepository {
    findById(id: string): Promise<Profile | null>;
    findByName(name: string): Promise<Profile | null>;
    findAll(): Promise<Profile[]>;
    save(profile: Profile): Promise<void>;
}
