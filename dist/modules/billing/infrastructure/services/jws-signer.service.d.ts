import type { DocumentSigner } from '../../application/interfaces/generator-ports.interface.js';
import { SigningKeysService } from './signing-keys.service.js';
export declare class JwsSignerService implements DocumentSigner {
    private readonly keys;
    constructor(keys: SigningKeysService);
    signDocument(payload: Record<string, unknown>): Promise<string>;
    signSoftware(payload: Record<string, unknown>): Promise<string>;
    signRequest(payload: Record<string, unknown>): Promise<string>;
    private sign;
}
