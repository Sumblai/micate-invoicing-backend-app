import type { UseCase } from '../../../../../core/application/use-case.js';
import type { Profile } from '../../../domain/entities/profile.entity.js';
import { type ProfileRepository } from '../../../domain/repositories/profile.repository.js';
export declare class ListProfilesUseCase implements UseCase<void, Profile[]> {
    private readonly profiles;
    constructor(profiles: ProfileRepository);
    execute(): Promise<Profile[]>;
}
