import type { UseCase } from '../../../../../core/application/use-case.js';
import type { Profile } from '../../../domain/entities/profile.entity.js';
import { type ProfileRepository } from '../../../domain/repositories/profile.repository.js';
export declare class FindProfileByIdUseCase implements UseCase<string, Profile> {
    private readonly profiles;
    constructor(profiles: ProfileRepository);
    execute(id: string): Promise<Profile>;
}
