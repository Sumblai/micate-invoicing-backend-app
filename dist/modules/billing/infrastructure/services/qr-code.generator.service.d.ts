import type { QrCodeGenerator } from '../../application/interfaces/generator-ports.interface.js';
export declare class QrCodeGeneratorService implements QrCodeGenerator {
    generatePng(content: string): Promise<Buffer>;
}
