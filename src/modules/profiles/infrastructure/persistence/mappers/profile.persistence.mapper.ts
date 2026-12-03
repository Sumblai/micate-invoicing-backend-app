import { Profile } from '../../../domain/entities/profile.entity.js';
import { ProfileName } from '../../../domain/value-objects/profile-name.vo.js';

export interface ProfileRow {
  id: string;
  name: string;
  description: string | null;
  permissions: unknown;
}

function toStringArray(value: unknown): string[] {
  return Array.isArray(value) ? (value as string[]) : [];
}

/** Mapper — linha da BD ↔ entidade de domínio. */
export class ProfilePersistenceMapper {
  static toDomain(row: ProfileRow): Profile {
    return Profile.rehydrate(
      {
        name: ProfileName.create(row.name),
        description: row.description,
        permissions: toStringArray(row.permissions),
      },
      row.id,
    );
  }

  static toPersistence(profile: Profile): {
    name: string;
    description: string | null;
    permissions: string[];
  } {
    return {
      name: profile.name,
      description: profile.description,
      permissions: [...profile.permissions],
    };
  }
}
