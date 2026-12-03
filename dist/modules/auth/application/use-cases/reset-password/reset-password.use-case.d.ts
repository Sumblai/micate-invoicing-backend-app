import type { UseCase } from '../../../../../core/application/use-case.js';
import type { ClockPort } from '../../../../../core/application/ports/clock.port.js';
import { type PasswordHasherPort, type UserRepository } from '../../../../users/index.js';
import { RecordAuditUseCase } from '../../../../audit/application/use-cases/record-audit/record-audit.use-case.js';
import { type PasswordResetTokenRepository } from '../../../domain/repositories/password-reset-token.repository.js';
import type { ResetPasswordInput } from './reset-password.input.js';
export interface ResetPasswordResult {
    readonly message: string;
}
export declare class ResetPasswordUseCase implements UseCase<ResetPasswordInput, ResetPasswordResult> {
    private readonly users;
    private readonly passwordResetTokens;
    private readonly passwordHasher;
    private readonly clock;
    private readonly recordAudit;
    constructor(users: UserRepository, passwordResetTokens: PasswordResetTokenRepository, passwordHasher: PasswordHasherPort, clock: ClockPort, recordAudit: RecordAuditUseCase);
    execute(input: ResetPasswordInput): Promise<ResetPasswordResult>;
}
