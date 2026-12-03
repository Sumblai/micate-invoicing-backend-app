import type { UserStatus } from '../../domain/enums/user-status.enum.js';

/** Filtros de listagem de utilizadores. */
export interface UserFilter {
  readonly search?: string;
  readonly status?: UserStatus;
  readonly profileId?: string;
}
