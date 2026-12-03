import type { UserStatus } from '../../../../domain/enums/user-status.enum.js';

/** Response — utilizador (nunca inclui o hash da palavra-passe). */
export interface UserResponse {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly status: UserStatus;
  readonly profileId: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

