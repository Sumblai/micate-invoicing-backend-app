import { Injectable } from '@nestjs/common';
import * as QRCode from 'qrcode';
import type { QrCodeGenerator } from '../../application/interfaces/generator-ports.interface.js';

/**
 * Gerador de QR Code (Anexo III do DE 683/25):
 * PNG 350×350, QR Model 2 versão 4, correcção de erros M, UTF-8.
 */
@Injectable()
export class QrCodeGeneratorService implements QrCodeGenerator {
  generatePng(content: string): Promise<Buffer> {
    return QRCode.toBuffer(content, {
      type: 'png',
      width: 350,
      margin: 1,
      errorCorrectionLevel: 'M',
    });
  }
}
