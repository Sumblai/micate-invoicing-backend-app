import type { UserStatus } from '../../domain/enums/user-status.enum.js';
export interface UserFilter {
    readonly search?: string;
    readonly status?: UserStatus;
    readonly profileId?: string;
}
