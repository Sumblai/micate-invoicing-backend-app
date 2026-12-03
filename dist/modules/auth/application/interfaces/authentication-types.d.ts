import type { AuthUser } from '../../../users/application/interfaces/auth-user.interface.js';
declare module '@nestjs/authentication' {
    interface AuthenticationTypes {
        user: AuthUser;
        refreshTokens: false;
    }
}
export type { AuthUser };
