import { Profile } from '../../../domain/entities/profile.entity.js';
export interface ProfileRow {
    id: string;
    name: string;
    description: string | null;
    permissions: unknown;
}
export declare class ProfilePersistenceMapper {
    static toDomain(row: ProfileRow): Profile;
    static toPersistence(profile: Profile): {
        name: string;
        description: string | null;
        permissions: string[];
    };
}
