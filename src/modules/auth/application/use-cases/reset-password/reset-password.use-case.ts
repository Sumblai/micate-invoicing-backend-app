import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { ClockPort } from '../../../../../core/application/ports/clock.port.js';
import { CLOCK_PORT } from '../../../../../core/application/ports/clock.port.js';
import {
  PASSWORD_HASHER_PORT,
  USER_REPOSITORY,
  UserPassword,
  type PasswordHasherPort,
  type UserRepository,
} from '../../../../users/index.js';
import { RecordAuditUseCase } from '../../../../audit/application/use-cases/record-audit/record-audit.use-case.js';
import { PasswordResetToken } from '../../../domain/entities/password-reset-token.entity.js';
import { InvalidResetTokenException } from '../../../domain/exceptions/invalid-reset-token.exception.js';
import {
  PASSWORD_RESET_TOKEN_REPOSITORY,
  type PasswordResetTokenRepository,
} from '../../../domain/repositories/password-reset-token.repository.js';
import type { ResetPasswordInput } from './reset-password.input.js';

export interface ResetPasswordResult {
  readonly message: string;
}

/** Use Case — repor palavra-passe com o token de recuperação. */
@Injectable()
export class ResetPasswordUseCase
  implements UseCase<ResetPasswordInput, ResetPasswordResult>
{
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(PASSWORD_RESET_TOKEN_REPOSITORY)
    private readonly passwordResetTokens: PasswordResetTokenRepository,
    @Inject(PASSWORD_HASHER_PORT)
    private readonly passwordHasher: PasswordHasherPort,
    @Inject(CLOCK_PORT) private readonly clock: ClockPort,
    private readonly recordAudit: RecordAuditUseCase,
  ) {}

  async execute(input: ResetPasswordInput): Promise<ResetPasswordResult> {
    const now = this.clock.now();
    const record = await this.passwordResetTokens.findByTokenHash(
      PasswordResetToken.hashRaw(input.token),
    );
    if (!record || !record.isValid(now)) {
      throw new InvalidResetTokenException();
    }

    const password = UserPassword.create(input.password); // política de password
    await this.users.updatePasswordHash(
      record.userId,
      await this.passwordHasher.hash(password.value),
    );
    record.markUsed(now);
    await this.passwordResetTokens.save(record);

    await this.recordAudit.execute({
      userId: record.userId,
      action: 'password_reset_completed',
      resource: 'auth',
    });

    return { message: 'Palavra-passe reposta com sucesso.' };
  }
}


