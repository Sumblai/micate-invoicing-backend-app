import { type PolicyBefore } from '@nestjs/authorization';
import type { AuthUser } from '../../../../users/application/interfaces/auth-user.interface.js';
export declare class AuditPolicy implements PolicyBefore<AuthUser> {
    before(user: AuthUser | null): true | undefined;
    view(user: AuthUser | null): boolean;
}
