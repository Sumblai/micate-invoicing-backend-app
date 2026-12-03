"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var SigningKeysService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SigningKeysService = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
let SigningKeysService = SigningKeysService_1 = class SigningKeysService {
    logger = new common_1.Logger(SigningKeysService_1.name);
    producerPrivateKeyPem;
    issuerPrivateKeyPem;
    softwareValidationNumber;
    productId;
    productVersion;
    isDevKey;
    constructor() {
        const producerKey = process.env['AGT_PRODUCER_PRIVATE_KEY'];
        const issuerKey = process.env['AGT_ISSUER_PRIVATE_KEY'];
        this.softwareValidationNumber =
            process.env['AGT_SOFTWARE_VALIDATION_NUMBER'] ?? 'C_DEV';
        this.productId = process.env['AGT_PRODUCT_ID'] ?? 'Micate Factura';
        this.productVersion = process.env['AGT_PRODUCT_VERSION'] ?? '1.0.0';
        if (producerKey && issuerKey) {
            this.producerPrivateKeyPem = producerKey.replace(/\\n/g, '\n');
            this.issuerPrivateKeyPem = issuerKey.replace(/\\n/g, '\n');
            this.isDevKey = false;
            return;
        }
        this.isDevKey = true;
        this.logger.warn('Chaves AGT não configuradas — a usar chaves RSA de desenvolvimento. ' +
            'Em produção, definir AGT_PRODUCER_PRIVATE_KEY e AGT_ISSUER_PRIVATE_KEY.');
        this.producerPrivateKeyPem = (0, node_crypto_1.generateKeyPairSync)('rsa', {
            modulusLength: 2048,
        }).privateKey.export({ type: 'pkcs8', format: 'pem' }).toString();
        this.issuerPrivateKeyPem = (0, node_crypto_1.generateKeyPairSync)('rsa', {
            modulusLength: 2048,
        }).privateKey.export({ type: 'pkcs8', format: 'pem' }).toString();
    }
};
exports.SigningKeysService = SigningKeysService;
exports.SigningKeysService = SigningKeysService = SigningKeysService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], SigningKeysService);
//# sourceMappingURL=signing-keys.service.js.map