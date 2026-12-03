export declare const PASSWORD_HASHER_PORT = "PASSWORD_HASHER_PORT";
export interface PasswordHasherPort {
    hash(rawPassword: string): Promise<string>;
    verify(rawPassword: string, passwordHash: string | undefined): Promise<boolean>;
    needsRehash(passwordHash: string): boolean;
}
