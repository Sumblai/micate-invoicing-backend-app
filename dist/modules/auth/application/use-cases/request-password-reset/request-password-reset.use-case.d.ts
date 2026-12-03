import type { UseCase } from '../../../../../core/application/use-case.js';
import type { ClockPort } from '../../../../../core/application/ports/clock.port.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import { type UserRepository } from '../../../../users/index.js';
import { RecordAuditUseCase } from '../../../../audit/application/use-cases/record-audit/record-audit.use-case.js';
import { type PasswordResetTokenRepository } from '../../../domain/repositories/password-reset-token.repository.js';
import type { RequestPasswordResetInput } from './request-password-reset.input.js';
export interface RequestPasswordResetResult {
    readonly message: string;
    readonly token?: string;
}
export declare class RequestPasswordResetUseCase implements UseCase<RequestPasswordResetInput, RequestPasswordResetResult> {
    private readonly users;
    private readonly passwordResetTokens;
    private readonly clock;
    private readonly ids;
    private readonly recordAudit;
    constructor(users: UserRepository, passwordResetTokens: PasswordResetTokenRepository, clock: ClockPort, ids: IdGeneratorPort, recordAudit: RecordAuditUseCase);
    execute(input: RequestPasswordResetInput): Promise<RequestPasswordResetResult>;
}
