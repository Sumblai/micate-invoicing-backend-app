import { type PolicyBefore } from '@nestjs/authorization';
import type { AuthUser } from '../../../../users/application/interfaces/auth-user.interface.js';
export declare class SalePolicy implements PolicyBefore<AuthUser> {
    before(user: AuthUser | null): true | undefined;
    register(user: AuthUser | null): boolean;
    manage(user: AuthUser | null): boolean;
}
