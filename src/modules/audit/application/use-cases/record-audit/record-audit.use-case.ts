import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import { ID_GENERATOR_PORT } from '../../../../../core/application/ports/id-generator.port.js';
import { AuditEntry } from '../../../domain/entities/audit-entry.entity.js';
import {
  AUDIT_REPOSITORY,
  type AuditRepository,
} from '../../../domain/repositories/audit.repository.js';
import type { RecordAuditInput } from './record-audit.input.js';

/**
 * Use Case — regista uma entrada no trilho de auditoria.
 * Usado pelo AuditTrailHandler (eventos de domínio) e pelos use cases de
 * autenticação (acções sem evento próprio).
 */
@Injectable()
export class RecordAuditUseCase implements UseCase<RecordAuditInput, void> {
  constructor(
    @Inject(AUDIT_REPOSITORY) private readonly audit: AuditRepository,
    @Inject(ID_GENERATOR_PORT) private readonly ids: IdGeneratorPort,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(input: RecordAuditInput): Promise<void> {
    const entry = AuditEntry.create({
      id: this.ids.generate(),
      companyId: input.companyId ?? null,
      userId: input.userId,
      action: input.action,
      resource: input.resource,
      details: input.details,
    });
    await this.audit.insert(entry);
  }
}


