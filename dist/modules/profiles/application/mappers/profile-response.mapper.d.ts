import type { Profile } from '../../domain/entities/profile.entity.js';
import type { ProfileResponse } from '../../presentation/http/dtos/responses/profile.response.js';
export declare class ProfileResponseMapper {
    static toResponse(profile: Profile): ProfileResponse;
    static toResponseList(profiles: Profile[]): ProfileResponse[];
}
