import type { AuthUser } from '../../../users/index.js';
import type { AuthUserResponse } from '../../presentation/http/dtos/responses/sign-in.response.js';

/** Mapper — AuthUser → resposta da API de autenticação. */
export class AuthResponseMapper {
  static toUserResponse(user: AuthUser): AuthUserResponse {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      active: user.active,
      profile: {
        id: user.profile.id,
        name: user.profile.name,
        permissions: [...user.profile.permissions],
      },
    };
  }
}
