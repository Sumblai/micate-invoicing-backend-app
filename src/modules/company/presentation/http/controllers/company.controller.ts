import { Body, Controller, Get, Put } from '@nestjs/common';
import { CurrentUser } from '@nestjs/authentication';
import type { AuthUser } from '../../../../users/application/interfaces/auth-user.interface.js';
import { Can } from '@nestjs/authorization';
import { CompanyResponseMapper } from '../../../application/mappers/company-response.mapper.js';
import { ConfigureCompanyUseCase } from '../../../application/use-cases/configure-company/configure-company.use-case.js';
import { FindCompanyUseCase } from '../../../application/use-cases/find-company/find-company.use-case.js';
import { ConfigureCompanyDto } from '../dtos/requests/configure-company.request.js';
import type { CompanyResponse } from '../dtos/responses/company.response.js';
import { CompanyPolicy } from '../policies/company.policy.js';

/** Dados fiscais da empresa (art. 10.º do DP 71/25). */
@Controller('company')
export class CompanyController {
  constructor(
    private readonly findCompany: FindCompanyUseCase,
    private readonly configureCompany: ConfigureCompanyUseCase,
  ) {}

  @Get()
  @Can.Anyone()
  async get(@CurrentUser() user: AuthUser): Promise<CompanyResponse> {
    const company = await this.findCompany.execute(user.companyId);
    return CompanyResponseMapper.toResponse(company);
  }

  @Put()
  @Can(CompanyPolicy, 'manage')
  async configure(@Body() body: ConfigureCompanyDto): Promise<CompanyResponse> {
    const company = await this.configureCompany.execute(body);
    return CompanyResponseMapper.toResponse(company);
  }
}
