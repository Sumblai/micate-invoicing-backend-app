import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { ClockPort } from '../../../../../core/application/ports/clock.port.js';
import { CLOCK_PORT } from '../../../../../core/application/ports/clock.port.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import { ID_GENERATOR_PORT } from '../../../../../core/application/ports/id-generator.port.js';
import {
  USER_REPOSITORY,
  type UserRepository,
} from '../../../../users/index.js';
import { RecordAuditUseCase } from '../../../../audit/application/use-cases/record-audit/record-audit.use-case.js';
import { PasswordResetToken } from '../../../domain/entities/password-reset-token.entity.js';
import {
  PASSWORD_RESET_TOKEN_REPOSITORY,
  type PasswordResetTokenRepository,
} from '../../../domain/repositories/password-reset-token.repository.js';
import type { RequestPasswordResetInput } from './request-password-reset.input.js';

export interface RequestPasswordResetResult {
  readonly message: string;
  /** Apenas em desenvolvimento (sem email). Nunca em produção. */
  readonly token?: string;
}

/**
 * Use Case — pedir recuperação de palavra-passe.
 *
 * Resposta sempre igual (não revela se o email existe). O token é guardado
 * apenas como hash SHA-256 e expira em 30 minutos.
 * TODO(Fase produção): enviar token por email via @nestjs/mail.
 */
@Injectable()
export class RequestPasswordResetUseCase
  implements
    UseCase<RequestPasswordResetInput, RequestPasswordResetResult>
{
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(PASSWORD_RESET_TOKEN_REPOSITORY)
    private readonly passwordResetTokens: PasswordResetTokenRepository,
    @Inject(CLOCK_PORT) private readonly clock: ClockPort,
    @Inject(ID_GENERATOR_PORT) private readonly ids: IdGeneratorPort,
    private readonly recordAudit: RecordAuditUseCase,
  ) {}

  async execute(
    input: RequestPasswordResetInput,
  ): Promise<RequestPasswordResetResult> {
    const email = input.email.toLowerCase().trim();
    const user = await this.users.findAuthUserByEmail(email);
    const message = 'Se o email existir, será enviado um pedido de recuperação.';

    if (user && user.active) {
      await this.passwordResetTokens.invalidateActive(user.id);
      const { token, rawToken } = PasswordResetToken.create({
        id: this.ids.generate(),
        userId: user.id,
        now: this.clock.now(),
      });
      await this.passwordResetTokens.save(token);
      await this.recordAudit.execute({
        userId: user.id,
        action: 'password_reset_requested',
        resource: 'auth',
      });

      // Em desenvolvimento, devolve-se o token para permitir o fluxo completo
      // sem email. Em produção, nunca devolver (enviar apenas por email).
      const isProduction = process.env['NODE_ENV'] === 'production';
      return { message, ...(isProduction ? {} : { token: rawToken }) };
    }

    await this.recordAudit.execute({
      userId: null,
      action: 'password_reset_requested_unknown_email',
      resource: 'auth',
      details: { email },
    });
    return { message };
  }
}


