import { Inject, Injectable } from '@nestjs/common';
import { TokenService } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import {
  PASSWORD_HASHER_PORT,
  USER_REPOSITORY,
  type AuthUser,
  type PasswordHasherPort,
  type UserRepository,
} from '../../../../users/index.js';
import { RecordAuditUseCase } from '../../../../audit/application/use-cases/record-audit/record-audit.use-case.js';
import { InvalidCredentialsException } from '../../../domain/exceptions/invalid-credentials.exception.js';
import type { SignInInput } from './sign-in.input.js';

export interface SignInResult {
  readonly user: AuthUser;
  readonly accessToken: string;
  readonly expiresIn: number;
}

/**
 * Use Case — autenticação por credenciais (email + palavra-passe).
 *
 * Regras de segurança (skill nestjs-auth):
 * - `verify(password, found?.passwordHash)` corre sempre, mesmo sem conta:
 *   o tempo de resposta não revela emails registados;
 * - resposta idêntica para email desconhecido, palavra-passe errada e
 *   conta inactiva;
 * - o hash da palavra-passe nunca sai deste contexto.
 */
@Injectable()
export class SignInUseCase implements UseCase<SignInInput, SignInResult> {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(PASSWORD_HASHER_PORT)
    private readonly passwordHasher: PasswordHasherPort,
    private readonly tokens: TokenService,
    private readonly recordAudit: RecordAuditUseCase,
  ) {}

  async execute(input: SignInInput): Promise<SignInResult> {
    const email = input.email.toLowerCase().trim();
    const found = await this.users.findCredentials(email);

    const valid = await this.passwordHasher.verify(
      input.password,
      found?.passwordHash,
    );

    if (!valid || !found || !found.user.active) {
      await this.recordAudit.execute({
        userId: null,
        action: 'login_failed',
        resource: 'auth',
        details: { email },
      });
      throw new InvalidCredentialsException();
    }

    if (this.passwordHasher.needsRehash(found.passwordHash)) {
      await this.users.updatePasswordHash(
        found.user.id,
        await this.passwordHasher.hash(input.password),
      );
    }

    await this.recordAudit.execute({
      userId: found.user.id,
      action: 'login_succeeded',
      resource: 'auth',
    });

    const issued = await this.tokens.issue(found.user.id, {
      method: 'password',
    });
    return {
      user: found.user,
      accessToken: issued.accessToken,
      expiresIn: issued.expiresIn,
    };
  }
}


