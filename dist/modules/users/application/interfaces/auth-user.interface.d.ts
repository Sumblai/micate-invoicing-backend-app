export interface AuthUserProfile {
    readonly id: string;
    readonly name: string;
    readonly permissions: string[];
}
export interface AuthUser {
    readonly id: string;
    readonly companyId: string;
    readonly name: string;
    readonly email: string;
    readonly active: boolean;
    readonly profile: AuthUserProfile;
}
