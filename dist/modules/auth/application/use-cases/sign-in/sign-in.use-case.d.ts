import { TokenService } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import { type AuthUser, type PasswordHasherPort, type UserRepository } from '../../../../users/index.js';
import { RecordAuditUseCase } from '../../../../audit/application/use-cases/record-audit/record-audit.use-case.js';
import type { SignInInput } from './sign-in.input.js';
export interface SignInResult {
    readonly user: AuthUser;
    readonly accessToken: string;
    readonly expiresIn: number;
}
export declare class SignInUseCase implements UseCase<SignInInput, SignInResult> {
    private readonly users;
    private readonly passwordHasher;
    private readonly tokens;
    private readonly recordAudit;
    constructor(users: UserRepository, passwordHasher: PasswordHasherPort, tokens: TokenService, recordAudit: RecordAuditUseCase);
    execute(input: SignInInput): Promise<SignInResult>;
}
