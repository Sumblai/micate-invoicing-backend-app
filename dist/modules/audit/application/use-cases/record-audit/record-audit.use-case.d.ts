import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import type { IdGeneratorPort } from '../../../../../core/application/ports/id-generator.port.js';
import { type AuditRepository } from '../../../domain/repositories/audit.repository.js';
import type { RecordAuditInput } from './record-audit.input.js';
export declare class RecordAuditUseCase implements UseCase<RecordAuditInput, void> {
    private readonly audit;
    private readonly ids;
    private readonly context;
    constructor(audit: AuditRepository, ids: IdGeneratorPort, context: AuthenticationContext);
    execute(input: RecordAuditInput): Promise<void>;
}
