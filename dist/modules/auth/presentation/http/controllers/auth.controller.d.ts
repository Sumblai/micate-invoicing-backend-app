import type { AuthUser } from '../../../../users/index.js';
import { RequestPasswordResetUseCase } from '../../../application/use-cases/request-password-reset/request-password-reset.use-case.js';
import { RegisterCompanyUseCase } from '../../../application/use-cases/register-company/register-company.use-case.js';
import { ResetPasswordUseCase } from '../../../application/use-cases/reset-password/reset-password.use-case.js';
import { SignInUseCase } from '../../../application/use-cases/sign-in/sign-in.use-case.js';
import { RegisterCompanyDto } from '../dtos/requests/register-company.request.js';
import { RequestPasswordResetDto, ResetPasswordDto } from '../dtos/requests/password-reset.request.js';
import { SignInDto } from '../dtos/requests/sign-in.request.js';
import type { AuthUserResponse, PasswordResetResponse, SignInResponse } from '../dtos/responses/sign-in.response.js';
export declare class AuthController {
    private readonly signIn;
    private readonly registerCompany;
    private readonly requestPasswordReset;
    private readonly resetPassword;
    constructor(signIn: SignInUseCase, registerCompany: RegisterCompanyUseCase, requestPasswordReset: RequestPasswordResetUseCase, resetPassword: ResetPasswordUseCase);
    login(body: SignInDto): Promise<SignInResponse>;
    register(body: RegisterCompanyDto): Promise<{
        companyId: string;
        message: string;
    }>;
    requestReset(body: RequestPasswordResetDto): Promise<PasswordResetResponse>;
    confirmReset(body: ResetPasswordDto): Promise<{
        message: string;
    }>;
    me(user: AuthUser): AuthUserResponse;
}
