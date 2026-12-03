import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import { FindCompanyUseCase } from '../../../../company/application/use-cases/find-company/find-company.use-case.js';
import type { Establishment } from '../../../domain/entities/establishment.entity.js';
import {
  ESTABLISHMENT_REPOSITORY,
  type EstablishmentRepository,
} from '../../../domain/repositories/establishment.repository.js';

/** Use Case — listar estabelecimentos da empresa. */
@Injectable()
export class ListEstablishmentsUseCase
  implements UseCase<void, Establishment[]>
{
  constructor(
    @Inject(ESTABLISHMENT_REPOSITORY)
    private readonly establishments: EstablishmentRepository,
    private readonly findCompany: FindCompanyUseCase,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(): Promise<Establishment[]> {
    const companyId = this.context.requireUser().companyId;
    const company = await this.findCompany.execute(companyId); // lança COMPANY_NOT_FOUND
    return this.establishments.findAll(company.id);
  }
}


