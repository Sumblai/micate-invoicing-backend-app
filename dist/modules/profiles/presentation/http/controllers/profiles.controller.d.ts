import { CreateProfileUseCase } from '../../../application/use-cases/create-profile/create-profile.use-case.js';
import { ListProfilesUseCase } from '../../../application/use-cases/list-profiles/list-profiles.use-case.js';
import { CreateProfileDto } from '../dtos/requests/create-profile.request.js';
import type { ProfileResponse } from '../dtos/responses/profile.response.js';
export declare class ProfilesController {
    private readonly createProfile;
    private readonly listProfiles;
    constructor(createProfile: CreateProfileUseCase, listProfiles: ListProfilesUseCase);
    list(): Promise<ProfileResponse[]>;
    create(body: CreateProfileDto): Promise<ProfileResponse>;
}
