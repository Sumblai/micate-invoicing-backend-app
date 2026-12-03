"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvalidFiscalDocumentException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class InvalidFiscalDocumentException extends domain_exception_js_1.DomainException {
    code = 'INVALID_FISCAL_DOCUMENT';
    constructor(message) {
        super(message);
    }
}
exports.InvalidFiscalDocumentException = InvalidFiscalDocumentException;
//# sourceMappingURL=invalid-fiscal-document.exception.js.map