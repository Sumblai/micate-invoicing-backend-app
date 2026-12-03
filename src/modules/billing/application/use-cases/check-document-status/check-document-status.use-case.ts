import { Inject, Injectable, Logger } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { UnitOfWorkPort } from '../../../../../core/application/ports/unit-of-work.port.js';
import { UNIT_OF_WORK_PORT } from '../../../../../core/application/ports/unit-of-work.port.js';
import type { OutboxPort } from '../../../../../core/application/ports/outbox.port.js';
import { OUTBOX_PORT } from '../../../../../core/application/ports/outbox.port.js';
import {
  AGT_GATEWAY,
  type AgtGateway,
} from '../../interfaces/agt-gateway.interface.js';
import { AgtDocumentStatus } from '../../../domain/enums/document-type.enum.js';
import {
  FISCAL_DOCUMENT_REPOSITORY,
  type FiscalDocumentRepository,
} from '../../../domain/repositories/fiscal-document.repository.js';

export interface CheckDocumentStatusResult {
  readonly checked: number;
  readonly validated: number;
  readonly rejected: number;
  readonly pending: number;
}

/**
 * Use Case — consultar validação posterior dos documentos (obterEstado).
 * Estados finais: V (válida), I (inválida — corrigir com nova emissão),
 * P (válida com penalização — envio > 24h sem contingência).
 */
@Injectable()
export class CheckDocumentStatusUseCase
  implements UseCase<void, CheckDocumentStatusResult>
{
  private readonly logger = new Logger(CheckDocumentStatusUseCase.name);

  constructor(
    @Inject(FISCAL_DOCUMENT_REPOSITORY)
    private readonly documents: FiscalDocumentRepository,
    @Inject(AGT_GATEWAY) private readonly agt: AgtGateway,
    @Inject(UNIT_OF_WORK_PORT) private readonly unitOfWork: UnitOfWorkPort,
    @Inject(OUTBOX_PORT) private readonly outbox: OutboxPort,
  ) {}

  async execute(): Promise<CheckDocumentStatusResult> {
    const submitted = await this.documents.findByAgtStatus(
      AgtDocumentStatus.SUBMITTED,
      50,
    );
    let validated = 0;
    let rejected = 0;
    let pending = 0;

    for (const document of submitted) {
      const state = document.state;
      if (!state.requestId || !state.submissionUuid) continue;
      try {
        const result = await this.agt.getStatus(
          state.requestId,
          state.submissionUuid,
        );
        if (result.status === 'PROCESSING') {
          pending += 1;
          continue;
        }
        document.markValidationResult(result.status, result.error);
        if (result.status === 'I') rejected += 1;
        else validated += 1;
      } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        this.logger.warn(
          `Falha ao consultar estado de ${state.documentNo.value}: ${message}`,
        );
        pending += 1;
      }
    }

    await this.unitOfWork.runInTransaction(async (ctx) => {
      for (const document of submitted) {
        await this.documents.save(document, ctx);
        await this.outbox.record(document.pullDomainEvents(), ctx);
      }
    });

    return { checked: submitted.length, validated, rejected, pending };
  }
}

