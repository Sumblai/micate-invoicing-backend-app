import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { CheckDocumentStatusUseCase } from '../../application/use-cases/check-document-status/check-document-status.use-case.js';
import { SubmitPendingDocumentsUseCase } from '../../application/use-cases/submit-pending-documents/submit-pending-documents.use-case.js';

/**
 * Processor AGT — submissão de documentos pendentes e consulta do estado
 * de validação posterior (modelo "validação a posteriori", Anexo II).
 */
@Injectable()
export class AgtSubmissionProcessor {
  private readonly logger = new Logger(AgtSubmissionProcessor.name);
  private processing = false;

  constructor(
    private readonly submitPending: SubmitPendingDocumentsUseCase,
    private readonly checkStatus: CheckDocumentStatusUseCase,
  ) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async process(): Promise<void> {
    if (this.processing) return;
    this.processing = true;
    try {
      const submitted = await this.submitPending.execute();
      if (submitted.submitted > 0 || submitted.failed > 0) {
        this.logger.log(
          `AGT: ${submitted.submitted} submetidos, ${submitted.failed} em contingência`,
        );
      }
      const status = await this.checkStatus.execute();
      if (status.validated > 0 || status.rejected > 0) {
        this.logger.log(
          `AGT: ${status.validated} validados, ${status.rejected} rejeitados`,
        );
      }
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.warn(`Processor AGT: ${message}`);
    } finally {
      this.processing = false;
    }
  }
}
