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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var AgtRestGateway_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgtRestGateway = void 0;
const common_1 = require("@nestjs/common");
const generator_ports_interface_js_1 = require("../../application/interfaces/generator-ports.interface.js");
const signing_keys_service_js_1 = require("./signing-keys.service.js");
let AgtRestGateway = AgtRestGateway_1 = class AgtRestGateway {
    keys;
    signer;
    logger = new common_1.Logger(AgtRestGateway_1.name);
    baseUrl;
    username;
    password;
    lastSuccess = null;
    constructor(keys, signer) {
        this.keys = keys;
        this.signer = signer;
        this.baseUrl =
            process.env['AGT_BASE_URL'] ??
                'https://sifphml.minfin.gov.ao/sigt/fe/v1';
        this.username = process.env['AGT_USERNAME'] ?? '';
        this.password = process.env['AGT_PASSWORD'] ?? '';
    }
    lastSuccessfulContact() {
        return this.lastSuccess;
    }
    async registerDocuments(payload) {
        const softwareInfoDetail = {
            productId: this.keys.productId,
            productVersion: this.keys.productVersion,
            softwareValidationNumber: this.keys.softwareValidationNumber,
        };
        const body = {
            ...payload,
            softwareInfo: {
                softwareInfoDetail,
                jwsSoftwareSignature: await this.signer.signSoftware(softwareInfoDetail),
            },
        };
        const response = await this.call('registarFactura', body);
        return { requestID: asString(response['requestID']) };
    }
    async getStatus(requestId, submissionUuid) {
        const response = await this.call('obterEstado', {
            requestID: requestId,
            submissionUUID: submissionUuid,
        });
        const status = asString(response['status']);
        if (status === 'V' || status === 'I' || status === 'P') {
            return { status, error: asString(response['error']) || undefined };
        }
        return { status: 'PROCESSING' };
    }
    async requestSeries(request) {
        const signature = await this.signer.signRequest({
            taxRegistrationNumber: request.taxRegistrationNumber,
            establishmentNumber: request.establishmentNumber,
            seriesYear: String(request.seriesYear),
            documentType: request.documentType,
        });
        const softwareInfoDetail = {
            productId: this.keys.productId,
            productVersion: this.keys.productVersion,
            softwareValidationNumber: this.keys.softwareValidationNumber,
        };
        const response = await this.call('solicitarSerie', {
            taxRegistrationNumber: request.taxRegistrationNumber,
            establishmentNumber: request.establishmentNumber,
            seriesYear: String(request.seriesYear),
            documentType: request.documentType,
            seriesContingencyIndicator: request.contingency ? 'S' : 'N',
            jwsSignature: signature,
            softwareInfo: {
                softwareInfoDetail,
                jwsSoftwareSignature: await this.signer.signSoftware(softwareInfoDetail),
            },
        });
        return { seriesCode: asString(response['seriesFEResult']) };
    }
    async call(service, body) {
        if (!this.username) {
            throw new Error('Credenciais AGT não configuradas (AGT_USERNAME/AGT_PASSWORD)');
        }
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 30_000);
        try {
            const response = await fetch(`${this.baseUrl}/${service}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    Authorization: `Basic ${Buffer.from(`${this.username}:${this.password}`).toString('base64')}`,
                },
                body: JSON.stringify(body),
                signal: controller.signal,
            });
            const json = (await response.json());
            if (!response.ok) {
                throw new Error(`AGT ${service} respondeu ${response.status}: ${JSON.stringify(json)}`);
            }
            this.lastSuccess = new Date();
            return json;
        }
        catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            this.logger.warn(`Falha na comunicação AGT (${service}): ${message}`);
            throw error;
        }
        finally {
            clearTimeout(timeout);
        }
    }
};
exports.AgtRestGateway = AgtRestGateway;
exports.AgtRestGateway = AgtRestGateway = AgtRestGateway_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(generator_ports_interface_js_1.DOCUMENT_SIGNER)),
    __metadata("design:paramtypes", [signing_keys_service_js_1.SigningKeysService, Object])
], AgtRestGateway);
function asString(value) {
    return typeof value === 'string' ? value : '';
}
//# sourceMappingURL=agt-rest.gateway.js.map