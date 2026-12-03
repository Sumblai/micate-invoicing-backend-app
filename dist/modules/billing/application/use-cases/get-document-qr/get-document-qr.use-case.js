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
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetDocumentQrUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const fiscal_document_not_found_exception_js_1 = require("../../../domain/exceptions/fiscal-document-not-found.exception.js");
const fiscal_document_repository_js_1 = require("../../../domain/repositories/fiscal-document.repository.js");
const generator_ports_interface_js_1 = require("../../interfaces/generator-ports.interface.js");
let GetDocumentQrUseCase = class GetDocumentQrUseCase {
    documents;
    qr;
    context;
    constructor(documents, qr, context) {
        this.documents = documents;
        this.qr = qr;
        this.context = context;
    }
    async execute(id) {
        const companyId = this.context.requireUser().companyId;
        const document = await this.documents.findById(id, companyId);
        if (!document)
            throw new fiscal_document_not_found_exception_js_1.FiscalDocumentNotFoundException(id);
        const url = 'https://portaldocontribuinte.minfin.gov.ao/consultar-fe?documentNo=' +
            encodeURIComponent(document.state.documentNo.value);
        const png = await this.qr.generatePng(url);
        return { url, png };
    }
};
exports.GetDocumentQrUseCase = GetDocumentQrUseCase;
exports.GetDocumentQrUseCase = GetDocumentQrUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(fiscal_document_repository_js_1.FISCAL_DOCUMENT_REPOSITORY)),
    __param(1, (0, common_1.Inject)(generator_ports_interface_js_1.QR_CODE_GENERATOR)),
    __metadata("design:paramtypes", [Object, Object, authentication_1.AuthenticationContext])
], GetDocumentQrUseCase);
//# sourceMappingURL=get-document-qr.use-case.js.map