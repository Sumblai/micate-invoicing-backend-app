import type { SaftGenerator, SaftInvoicingInput, SaftInventoryInput } from '../../application/interfaces/generator-ports.interface.js';
export declare class SaftGeneratorService implements SaftGenerator {
    generateInventoryXml(input: SaftInventoryInput): string;
    generateInvoicingXml(input: SaftInvoicingInput): string;
}
