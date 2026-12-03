import type { Profile } from '../../domain/entities/profile.entity.js';
import type { ProfileResponse } from '../../presentation/http/dtos/responses/profile.response.js';

/** Mapper — entidade Profile → resposta da API (nunca expõe estado interno). */
export class ProfileResponseMapper {
  static toResponse(profile: Profile): ProfileResponse {
    return {
      id: profile.id,
      name: profile.name,
      description: profile.description,
      permissions: [...profile.permissions],
    };
  }

  static toResponseList(profiles: Profile[]): ProfileResponse[] {
    return profiles.map((profile) => this.toResponse(profile));
  }
}
