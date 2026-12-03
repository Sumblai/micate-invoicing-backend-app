import { AuthenticationContext } from '@nestjs/authentication';
import type { UseCase } from '../../../../../core/application/use-case.js';
import { type FiscalDocumentRepository } from '../../../domain/repositories/fiscal-document.repository.js';
import { type QrCodeGenerator } from '../../interfaces/generator-ports.interface.js';
export interface DocumentQrResult {
    readonly url: string;
    readonly png: Buffer;
}
export declare class GetDocumentQrUseCase implements UseCase<string, DocumentQrResult> {
    private readonly documents;
    private readonly qr;
    private readonly context;
    constructor(documents: FiscalDocumentRepository, qr: QrCodeGenerator, context: AuthenticationContext);
    execute(id: string): Promise<DocumentQrResult>;
}
