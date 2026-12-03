import { Module } from '@nestjs/common';
import { CatalogModule } from '../catalog/catalog.module.js';
import { CompanyModule } from '../company/company.module.js';
import { SalesModule } from '../sales/sales.module.js';
import { StockModule } from '../stock/stock.module.js';
import { CheckDocumentStatusUseCase } from './application/use-cases/check-document-status/check-document-status.use-case.js';
import { FindFiscalDocumentByIdUseCase } from './application/use-cases/find-fiscal-document/find-fiscal-document.use-case.js';
import { GenerateSaftUseCase } from './application/use-cases/generate-saft/generate-saft.use-case.js';
import { GetDocumentQrUseCase } from './application/use-cases/get-document-qr/get-document-qr.use-case.js';
import { IssueCreditNoteUseCase } from './application/use-cases/issue-credit-note/issue-credit-note.use-case.js';
import { IssueDocumentUseCase } from './application/use-cases/issue-document/issue-document.use-case.js';
import { ListFiscalDocumentsUseCase } from './application/use-cases/list-fiscal-documents/list-fiscal-documents.use-case.js';
import { ListFiscalSeriesUseCase } from './application/use-cases/list-fiscal-series/list-fiscal-series.use-case.js';
import { RequestFiscalSeriesUseCase } from './application/use-cases/request-fiscal-series/request-fiscal-series.use-case.js';
import { SubmitPendingDocumentsUseCase } from './application/use-cases/submit-pending-documents/submit-pending-documents.use-case.js';
import {
  FISCAL_DOCUMENT_REPOSITORY,
  FISCAL_SERIES_REPOSITORY,
} from './domain/repositories/fiscal-document.repository.js';
import {
  DOCUMENT_SIGNER as SIGNER_TOKEN,
  QR_CODE_GENERATOR as QR_TOKEN,
  SAFT_GENERATOR as SAFT_TOKEN,
} from './application/interfaces/generator-ports.interface.js';
import { AGT_GATEWAY as AGT_TOKEN } from './application/interfaces/agt-gateway.interface.js';
import { DocumentHashService } from './domain/services/document-hash.service.js';
import { TaxCalculatorService } from './domain/services/tax-calculator.domain.service.js';
import {
  FiscalDocumentRepositoryImpl,
  FiscalSeriesRepositoryImpl,
} from './infrastructure/persistence/repositories/fiscal-document.repository.impl.js';
import { AgtRestGateway } from './infrastructure/services/agt-rest.gateway.js';
import { AgtSubmissionProcessor } from './infrastructure/services/agt-submission.processor.js';
import { JwsSignerService } from './infrastructure/services/jws-signer.service.js';
import { QrCodeGeneratorService } from './infrastructure/services/qr-code.generator.service.js';
import { SaftGeneratorService } from './infrastructure/services/saft-generator.service.js';
import { SaleInvoiceHandler } from './infrastructure/services/sale-invoice.handler.js';
import { SigningKeysService } from './infrastructure/services/signing-keys.service.js';
import { BillingController } from './presentation/http/controllers/billing.controller.js';
import { BillingPolicy } from './presentation/http/policies/billing.policy.js';

/**
 * Módulo Billing — motor de facturação e conformidade fiscal (AGT).
 * ★ Fase crítica (docs/fiscal/03-matriz-conformidade.md).
 *
 * Estrutura (Clean Architecture):
 * - domain/        → FiscalDocument/FiscalSeries (agregados), DocumentNo,
 *                    serviços de domínio (TaxCalculator, DocumentHash —
 *                    encadeamento), eventos, portas, excepções
 * - application/   → use cases (issue-document, issue-credit-note,
 *                    séries, workers AGT, SAF-T, QR), portas (AgtGateway,
 *                    DocumentSigner, QrCodeGenerator, SaftGenerator)
 * - infrastructure/→ persistência Prisma, JwsSigner (RS256), AgtRestGateway
 *                    (SIGT), QrCodeGenerator, SaftGenerator,
 *                    SaleInvoiceHandler (eventos de venda),
 *                    AgtSubmissionProcessor (cron)
 * - presentation/  → http/ (controller, dtos class-validator, policy)
 */
@Module({
  imports: [CompanyModule, SalesModule, CatalogModule, StockModule],
  controllers: [BillingController],
  providers: [
    // Use cases
    IssueDocumentUseCase,
    IssueCreditNoteUseCase,
    FindFiscalDocumentByIdUseCase,
    ListFiscalDocumentsUseCase,
    GetDocumentQrUseCase,
    RequestFiscalSeriesUseCase,
    ListFiscalSeriesUseCase,
    SubmitPendingDocumentsUseCase,
    CheckDocumentStatusUseCase,
    GenerateSaftUseCase,
    // Domínio
    TaxCalculatorService,
    DocumentHashService,
    // Infraestrutura
    FiscalDocumentRepositoryImpl,
    FiscalSeriesRepositoryImpl,
    { provide: FISCAL_DOCUMENT_REPOSITORY, useExisting: FiscalDocumentRepositoryImpl },
    { provide: FISCAL_SERIES_REPOSITORY, useExisting: FiscalSeriesRepositoryImpl },
    SigningKeysService,
    JwsSignerService,
    { provide: SIGNER_TOKEN, useExisting: JwsSignerService },
    AgtRestGateway,
    { provide: AGT_TOKEN, useExisting: AgtRestGateway },
    QrCodeGeneratorService,
    { provide: QR_TOKEN, useExisting: QrCodeGeneratorService },
    SaftGeneratorService,
    { provide: SAFT_TOKEN, useExisting: SaftGeneratorService },
    SaleInvoiceHandler,
    AgtSubmissionProcessor,
    // Políticas
    BillingPolicy,
  ],
  exports: [
    FISCAL_DOCUMENT_REPOSITORY,
    IssueDocumentUseCase,
    FindFiscalDocumentByIdUseCase,
    ListFiscalDocumentsUseCase,
  ],
})
export class BillingModule {}
