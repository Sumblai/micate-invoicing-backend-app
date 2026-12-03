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
Object.defineProperty(exports, "__esModule", { value: true });
exports.JwsSignerService = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const signing_keys_service_js_1 = require("./signing-keys.service.js");
function b64url(input) {
    return Buffer.from(input).toString('base64url');
}
let JwsSignerService = class JwsSignerService {
    keys;
    constructor(keys) {
        this.keys = keys;
    }
    signDocument(payload) {
        return Promise.resolve(this.sign(payload, this.keys.issuerPrivateKeyPem));
    }
    signSoftware(payload) {
        return Promise.resolve(this.sign(payload, this.keys.producerPrivateKeyPem));
    }
    signRequest(payload) {
        return Promise.resolve(this.sign(payload, this.keys.issuerPrivateKeyPem));
    }
    sign(payload, privateKeyPem) {
        const header = { typ: 'JWS', alg: 'RS256' };
        const signingInput = `${b64url(JSON.stringify(header))}.${b64url(JSON.stringify(payload))}`;
        const signer = (0, node_crypto_1.createSign)('RSA-SHA256');
        signer.update(signingInput);
        return `${signingInput}.${signer.sign(privateKeyPem).toString('base64url')}`;
    }
};
exports.JwsSignerService = JwsSignerService;
exports.JwsSignerService = JwsSignerService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [signing_keys_service_js_1.SigningKeysService])
], JwsSignerService);
//# sourceMappingURL=jws-signer.service.js.map