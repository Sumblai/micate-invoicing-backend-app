import { AuthenticationContext } from '@nestjs/authentication';
import { Inject, Injectable } from '@nestjs/common';
import type { UseCase } from '../../../../../core/application/use-case.js';
import { FiscalDocumentNotFoundException } from '../../../domain/exceptions/fiscal-document-not-found.exception.js';
import {
  FISCAL_DOCUMENT_REPOSITORY,
  type FiscalDocumentRepository,
} from '../../../domain/repositories/fiscal-document.repository.js';
import {
  QR_CODE_GENERATOR,
  type QrCodeGenerator,
} from '../../interfaces/generator-ports.interface.js';

export interface DocumentQrResult {
  readonly url: string;
  readonly png: Buffer;
}

/**
 * Use Case — geração do QR Code do documento (Anexo III do DE 683/25):
 * `https://portaldocontribuinte.minfin.gov.ao/consultar-fe?documentNo=<documentNo>`
 * em PNG 350×350 (Model 2 v4, EC M, UTF-8).
 */
@Injectable()
export class GetDocumentQrUseCase implements UseCase<string, DocumentQrResult> {
  constructor(
    @Inject(FISCAL_DOCUMENT_REPOSITORY)
    private readonly documents: FiscalDocumentRepository,
    @Inject(QR_CODE_GENERATOR) private readonly qr: QrCodeGenerator,
    private readonly context: AuthenticationContext,
  ) {}

  async execute(id: string): Promise<DocumentQrResult> {
    const companyId = this.context.requireUser().companyId;
    const document = await this.documents.findById(id, companyId);
    if (!document) throw new FiscalDocumentNotFoundException(id);

    const url =
      'https://portaldocontribuinte.minfin.gov.ao/consultar-fe?documentNo=' +
      encodeURIComponent(document.state.documentNo.value);
    const png = await this.qr.generatePng(url);
    return { url, png };
  }
}

