import { User } from '../../../domain/entities/user.entity.js';
import { UserStatus } from '../../../domain/enums/user-status.enum.js';
import { UserEmail } from '../../../domain/value-objects/user-email.vo.js';
import type { AuthUser } from '../../../application/interfaces/auth-user.interface.js';

export interface UserRow {
  id: string;
  companyId: string;
  name: string;
  email: string;
  passwordHash: string;
  profileId: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserRowWithProfile extends UserRow {
  profile: {
    id: string;
    name: string;
    description: string | null;
    permissions: unknown;
  };
}

function toStringArray(value: unknown): string[] {
  return Array.isArray(value) ? (value as string[]) : [];
}

/** Mapper — linha da BD ↔ entidade de domínio / AuthUser. */
export class UserPersistenceMapper {
  static toDomain(row: UserRow): User {
    return User.rehydrate(
      {
        companyId: row.companyId,
        name: row.name,
        email: UserEmail.create(row.email),
        passwordHash: row.passwordHash,
        profileId: row.profileId,
        status: row.active ? UserStatus.ACTIVE : UserStatus.INACTIVE,
        createdAt: row.createdAt,
        updatedAt: row.updatedAt,
      },
      row.id,
    );
  }

  static toPersistence(user: User): Omit<UserRow, 'id' | 'createdAt'> {
    const state = user.state;
    return {
      companyId: state.companyId,
      name: state.name,
      email: state.email.value,
      passwordHash: state.passwordHash,
      profileId: state.profileId,
      active: state.status === UserStatus.ACTIVE,
      updatedAt: state.updatedAt,
    };
  }

  static toAuthUser(row: UserRowWithProfile): AuthUser {
    return {
      id: row.id,
      companyId: row.companyId,
      name: row.name,
      email: row.email,
      active: row.active,
      profile: {
        id: row.profile.id,
        name: row.profile.name,
        permissions: toStringArray(row.profile.permissions),
      },
    };
  }
}
