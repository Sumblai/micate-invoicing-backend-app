import type { UserResponse } from './user.response.js';

/** Response — lista de utilizadores. */
export interface UserListResponse {
  readonly items: UserResponse[];
  readonly total: number;
}
