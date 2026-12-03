export interface AuthUserResponse {
    readonly id: string;
    readonly name: string;
    readonly email: string;
    readonly active: boolean;
    readonly profile: {
        readonly id: string;
        readonly name: string;
        readonly permissions: string[];
    };
}
export interface SignInResponse {
    readonly user: AuthUserResponse;
    readonly accessToken: string;
    readonly expiresIn: number;
}
export interface PasswordResetResponse {
    readonly message: string;
    readonly token?: string;
}
