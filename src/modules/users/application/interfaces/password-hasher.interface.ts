export const PASSWORD_HASHER_PORT = 'PASSWORD_HASHER_PORT';

/**
 * Porta de hashing de palavras-passe — implementada na infraestrutura
 * (wrapper do PasswordHasher do @nestjs/authentication, scrypt).
 */
export interface PasswordHasherPort {
  hash(rawPassword: string): Promise<string>;
  /** Verificação timing-safe; corre também sem hash (conta inexistente). */
  verify(rawPassword: string, passwordHash: string | undefined): Promise<boolean>;
  needsRehash(passwordHash: string): boolean;
}
