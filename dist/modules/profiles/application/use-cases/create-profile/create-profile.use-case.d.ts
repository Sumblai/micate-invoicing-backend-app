import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import { Profile } from '../../../domain/entities/profile.entity.js';
import { type ProfileRepository } from '../../../domain/repositories/profile.repository.js';
import type { CreateProfileInput } from './create-profile.input.js';
export declare class CreateProfileUseCase implements UseCase<CreateProfileInput, Profile> {
    private readonly profiles;
    private readonly ids;
    constructor(profiles: ProfileRepository, ids: IdGeneratorPort);
    execute(input: CreateProfileInput): Promise<Profile>;
}
