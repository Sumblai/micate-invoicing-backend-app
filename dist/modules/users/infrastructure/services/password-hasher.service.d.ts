import { PasswordHasher } from '@nestjs/authentication';
import type { PasswordHasherPort } from '../../application/interfaces/password-hasher.interface.js';
export declare class PasswordHasherService implements PasswordHasherPort {
    private readonly hasher;
    constructor(hasher: PasswordHasher);
    hash(rawPassword: string): Promise<string>;
    verify(rawPassword: string, passwordHash: string | undefined): Promise<boolean>;
    needsRehash(passwordHash: string): boolean;
}
