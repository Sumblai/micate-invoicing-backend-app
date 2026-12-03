import { AuthenticationRegistry, JwtBearerProvider, type JwtClaims } from '@nestjs/authentication';
import { type AuthUser, type UserRepository } from '../../../users/index.js';
export declare class JwtAuth extends JwtBearerProvider<AuthUser> {
    private readonly users;
    constructor(users: UserRepository, registry: AuthenticationRegistry);
    validate({ sub }: JwtClaims): Promise<AuthUser | null>;
}
