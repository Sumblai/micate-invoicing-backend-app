import type { AgtGateway, AgtRegistrationResult, AgtSeriesRequest, AgtSeriesResult, AgtStatusResult } from '../../application/interfaces/agt-gateway.interface.js';
import { type DocumentSigner } from '../../application/interfaces/generator-ports.interface.js';
import { SigningKeysService } from './signing-keys.service.js';
export declare class AgtRestGateway implements AgtGateway {
    private readonly keys;
    private readonly signer;
    private readonly logger;
    private readonly baseUrl;
    private readonly username;
    private readonly password;
    private lastSuccess;
    constructor(keys: SigningKeysService, signer: DocumentSigner);
    lastSuccessfulContact(): Date | null;
    registerDocuments(payload: Record<string, unknown>): Promise<AgtRegistrationResult>;
    getStatus(requestId: string, submissionUuid: string): Promise<AgtStatusResult>;
    requestSeries(request: AgtSeriesRequest): Promise<AgtSeriesResult>;
    private call;
}
