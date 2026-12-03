export declare class SigningKeysService {
    private readonly logger;
    readonly producerPrivateKeyPem: string;
    readonly issuerPrivateKeyPem: string;
    readonly softwareValidationNumber: string;
    readonly productId: string;
    readonly productVersion: string;
    readonly isDevKey: boolean;
    constructor();
}
