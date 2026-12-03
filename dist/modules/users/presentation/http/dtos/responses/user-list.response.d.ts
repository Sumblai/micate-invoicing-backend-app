import type { UserResponse } from './user.response.js';
export interface UserListResponse {
    readonly items: UserResponse[];
    readonly total: number;
}
