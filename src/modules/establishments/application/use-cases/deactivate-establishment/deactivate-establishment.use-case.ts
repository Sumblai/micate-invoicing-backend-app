import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import type { Establishment } from '../../../domain/entities/establishment.entity.js';
import { EstablishmentNotFoundException } from '../../../domain/exceptions/establishment-not-found.exception.js';
import {
  ESTABLISHMENT_REPOSITORY,
  type EstablishmentRepository,
} from '../../../domain/repositories/establishment.repository.js';

/** Use Case — desactivar estabelecimento (sem eliminação: rastreabilidade fiscal). */
@Injectable()
export class DeactivateEstablishmentUseCase
  implements UseCase<string, Establishment>
{
  constructor(
    @Inject(ESTABLISHMENT_REPOSITORY)
    private readonly establishments: EstablishmentRepository,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(id: string): Promise<Establishment> {
    const companyId = this.context.requireUser().companyId;
    const establishment = await this.establishments.findById(id);
    if (!establishment || establishment.state.companyId !== companyId) {
      throw new EstablishmentNotFoundException(id);
    }

    establishment.deactivate();
    await this.unitOfWork.runInTransaction(async (ctx) => {
      await this.establishments.save(establishment, ctx);
      await this.outbox.record(establishment.pullDomainEvents(), ctx);
    });

    const updated = await this.establishments.findById(id);
    if (!updated) throw new EstablishmentNotFoundException(id);
    return updated;
  }
}


