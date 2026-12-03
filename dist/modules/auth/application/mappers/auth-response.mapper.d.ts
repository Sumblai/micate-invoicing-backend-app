import type { AuthUser } from '../../../users/index.js';
import type { AuthUserResponse } from '../../presentation/http/dtos/responses/sign-in.response.js';
export declare class AuthResponseMapper {
    static toUserResponse(user: AuthUser): AuthUserResponse;
}
