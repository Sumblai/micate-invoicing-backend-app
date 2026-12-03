import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { CurrentUser, Public } from '@nestjs/authentication';
import { Can } from '@nestjs/authorization';
import type { AuthUser } from '../../../../users/index.js';
import { AuthResponseMapper } from '../../../application/mappers/auth-response.mapper.js';
import { RequestPasswordResetUseCase } from '../../../application/use-cases/request-password-reset/request-password-reset.use-case.js';
import { RegisterCompanyUseCase } from '../../../application/use-cases/register-company/register-company.use-case.js';
import { ResetPasswordUseCase } from '../../../application/use-cases/reset-password/reset-password.use-case.js';
import { SignInUseCase } from '../../../application/use-cases/sign-in/sign-in.use-case.js';
import {
  RegisterCompanyDto,
} from '../dtos/requests/register-company.request.js';
import {
  RequestPasswordResetDto,
  ResetPasswordDto,
} from '../dtos/requests/password-reset.request.js';
import { SignInDto } from '../dtos/requests/sign-in.request.js';
import type {
  AuthUserResponse,
  PasswordResetResponse,
  SignInResponse,
} from '../dtos/responses/sign-in.response.js';

/** Autenticação e recuperação de palavra-passe. */
@Controller('auth')
export class AuthController {
  constructor(
    private readonly signIn: SignInUseCase,
    private readonly registerCompany: RegisterCompanyUseCase,
    private readonly requestPasswordReset: RequestPasswordResetUseCase,
    private readonly resetPassword: ResetPasswordUseCase,
  ) {}

  /** Autenticação — não cria recurso, por isso 200 (não 201). */
  @Public()
  @Post('login')
  @HttpCode(200)
  async login(@Body() body: SignInDto): Promise<SignInResponse> {
    const result = await this.signIn.execute(body);
    return {
      user: AuthResponseMapper.toUserResponse(result.user),
      accessToken: result.accessToken,
      expiresIn: result.expiresIn,
    };
  }

  @Public()
  @Post('register-company')
  @HttpCode(201)
  async register(
    @Body() body: RegisterCompanyDto,
  ): Promise<{ companyId: string; message: string }> {
    const result = await this.registerCompany.execute({
      company: {
        name: body.companyName,
        vatNumber: body.vatNumber,
        vatRegime: body.vatRegime,
        address: body.address,
        phone: body.phone,
        email: body.companyEmail,
      },
      admin: {
        name: body.adminName,
        email: body.adminEmail,
        password: body.adminPassword,
      },
    });
    return {
      companyId: result.companyId,
      message: 'Empresa registada com sucesso. Faça login para continuar.',
    };
  }

  @Public()
  @Post('password-reset/request')
  @HttpCode(200)
  requestReset(
    @Body() body: RequestPasswordResetDto,
  ): Promise<PasswordResetResponse> {
    return this.requestPasswordReset.execute(body);
  }

  @Public()
  @Post('password-reset/confirm')
  @HttpCode(200)
  confirmReset(
    @Body() body: ResetPasswordDto,
  ): Promise<{ message: string }> {
    return this.resetPassword.execute(body);
  }

  /** Utilizador autenticado actual. */
  @Get('me')
  @Can.Anyone()
  me(@CurrentUser() user: AuthUser): AuthUserResponse {
    return AuthResponseMapper.toUserResponse(user);
  }
}
