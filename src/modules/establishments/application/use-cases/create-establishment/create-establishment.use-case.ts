import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import { ID_GENERATOR_PORT } from '../../../../../core/application/ports/id-generator.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import { FindCompanyUseCase } from '../../../../company/application/use-cases/find-company/find-company.use-case.js';
import { Establishment } from '../../../domain/entities/establishment.entity.js';
import { EstablishmentAlreadyExistsException } from '../../../domain/exceptions/establishment-already-exists.exception.js';
import { EstablishmentNotFoundException } from '../../../domain/exceptions/establishment-not-found.exception.js';
import {
  ESTABLISHMENT_REPOSITORY,
  type EstablishmentRepository,
} from '../../../domain/repositories/establishment.repository.js';
import type { CreateEstablishmentInput } from './create-establishment.input.js';

/**
 * Use Case — criar estabelecimento (art. 24.º do DP 71/25).
 * O `code` corresponde ao establishmentNumber registado na AGT.
 */
@Injectable()
export class CreateEstablishmentUseCase
  implements UseCase<CreateEstablishmentInput, Establishment>
{
  constructor(
    @Inject(ESTABLISHMENT_REPOSITORY)
    private readonly establishments: EstablishmentRepository,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
    @Inject(ID_GENERATOR_PORT) private readonly ids: IdGeneratorPort,
    private readonly findCompany: FindCompanyUseCase,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: CreateEstablishmentInput): Promise<Establishment> {
    const companyId = this.context.requireUser().companyId;
    const company = await this.findCompany.execute(companyId); // lança COMPANY_NOT_FOUND

    const duplicate = await this.establishments.findByCode(
      company.id,
      input.code.trim(),
    );
    if (duplicate) {
      throw new EstablishmentAlreadyExistsException(input.code.trim());
    }

    const establishment = Establishment.create({
      id: this.ids.generate(),
      companyId: company.id,
      code: input.code,
      name: input.name,
      address: input.address,
    });

    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.establishments.save(establishment, ctx);
      await this.outbox.record(establishment.pullDomainEvents(), ctx);
    });

    const created = await this.establishments.findById(establishment.id);
    if (!created) throw new EstablishmentNotFoundException(establishment.id);
    return created;
  }
}


