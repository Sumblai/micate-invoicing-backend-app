import { createHash, randomBytes } from 'node:crypto';

export interface PasswordResetTokenProps {
  userId: string;
  tokenHash: string;
  expiresAt: Date;
  usedAt: Date | null;
}

export const RESET_TOKEN_TTL_MS = 30 * 60 * 1000; // 30 minutos

/**
 * Entidade PasswordResetToken — token de recuperação de palavra-passe.
 *
 * Invariantes de segurança:
 * - apenas o hash SHA-256 do token é persistido;
 * - token de uso único (usedAt) e com expiração;
 * - verificação por hash (sem comparação de texto simples).
 */
export class PasswordResetToken {
  private constructor(
    private props: PasswordResetTokenProps,
    private readonly _id: string,
  ) {}

  /** Cria um novo token e devolve também o valor bruto (enviar ao utilizador). */
  static create(input: {
    id: string;
    userId: string;
    now: Date;
    ttlMs?: number;
  }): { token: PasswordResetToken; rawToken: string } {
    const rawToken = randomBytes(32).toString('base64url');
    return {
      rawToken,
      token: new PasswordResetToken(
        {
          userId: input.userId,
          tokenHash: PasswordResetToken.hashRaw(rawToken),
          expiresAt: new Date(input.now.getTime() + (input.ttlMs ?? RESET_TOKEN_TTL_MS)),
          usedAt: null,
        },
        input.id,
      ),
    };
  }

  static rehydrate(props: PasswordResetTokenProps, id: string): PasswordResetToken {
    return new PasswordResetToken(props, id);
  }

  /** Hash SHA-256 de um token bruto (para lookup e verificação). */
  static hashRaw(rawToken: string): string {
    return createHash('sha256').update(rawToken).digest('hex');
  }

  isValid(now: Date): boolean {
    return this.props.usedAt === null && this.props.expiresAt > now;
  }

  markUsed(now: Date): void {
    this.props.usedAt = now;
  }

  get id(): string {
    return this._id;
  }

  get userId(): string {
    return this.props.userId;
  }

  get tokenHash(): string {
    return this.props.tokenHash;
  }

  get state(): Readonly<PasswordResetTokenProps> {
    return this.props;
  }
}
