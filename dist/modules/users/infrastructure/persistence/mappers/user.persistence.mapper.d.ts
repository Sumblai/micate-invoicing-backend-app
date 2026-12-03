import { User } from '../../../domain/entities/user.entity.js';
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
export declare class UserPersistenceMapper {
    static toDomain(row: UserRow): User;
    static toPersistence(user: User): Omit<UserRow, 'id' | 'createdAt'>;
    static toAuthUser(row: UserRowWithProfile): AuthUser;
}
