import { Injectable } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import type { PasswordHasherPort } from '../../application/interfaces/password-hasher.interface.js';

/**
 * Implementação da porta PasswordHasherPort — wrapper do PasswordHasher
 * do @nestjs/authentication (scrypt, verificação timing-safe).
 */
@Injectable()
export class PasswordHasherService implements PasswordHasherPort {
  constructor(private readonly hasher: PasswordHasher) {}

  hash(rawPassword: string): Promise<string> {
    return this.hasher.hash(rawPassword);
  }

  verify(
    rawPassword: string,
    passwordHash: string | undefined,
  ): Promise<boolean> {
    return this.hasher.verify(rawPassword, passwordHash);
  }

  needsRehash(passwordHash: string): boolean {
    return this.hasher.needsRehash(passwordHash);
  }
}
