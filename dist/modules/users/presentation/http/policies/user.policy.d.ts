import { type PolicyBefore } from '@nestjs/authorization';
import type { AuthUser } from '../../../application/interfaces/auth-user.interface.js';
export declare class UserPolicy implements PolicyBefore<AuthUser> {
    before(user: AuthUser | null): true | undefined;
    manage(user: AuthUser | null): boolean;
}
