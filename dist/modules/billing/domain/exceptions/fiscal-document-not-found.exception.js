"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FiscalDocumentNotFoundException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class FiscalDocumentNotFoundException extends domain_exception_js_1.DomainException {
    code = 'FISCAL_DOCUMENT_NOT_FOUND';
    constructor(identifier) {
        super(identifier
            ? `Documento fiscal não encontrado: ${identifier}`
            : 'Documento fiscal não encontrado');
    }
}
exports.FiscalDocumentNotFoundException = FiscalDocumentNotFoundException;
//# sourceMappingURL=fiscal-document-not-found.exception.js.map