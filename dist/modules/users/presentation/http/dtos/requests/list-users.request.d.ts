import { UserStatus } from '../../../../domain/enums/user-status.enum.js';
export declare class ListUsersQueryDto {
    search?: string;
    status?: UserStatus;
    profileId?: string;
}
