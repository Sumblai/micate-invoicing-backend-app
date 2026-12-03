"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentNo = void 0;
const value_object_base_js_1 = require("../../../../core/domain/value-object.base.js");
const invalid_fiscal_document_exception_js_1 = require("../exceptions/invalid-fiscal-document.exception.js");
const DOCUMENT_NO_PATTERN = /^[A-Z]{2} [A-Za-z0-9-]+\/\d+$/;
class DocumentNo extends value_object_base_js_1.ValueObject {
    constructor(value) {
        super({ value });
    }
    static create(documentType, seriesCode, sequence) {
        const value = `${documentType} ${seriesCode}/${sequence}`;
        if (!DOCUMENT_NO_PATTERN.test(value)) {
            throw new invalid_fiscal_document_exception_js_1.InvalidFiscalDocumentException(`Número de documento inválido: "${value}"`);
        }
        return new DocumentNo(value);
    }
    static fromString(raw) {
        const value = raw.trim();
        if (!DOCUMENT_NO_PATTERN.test(value)) {
            throw new invalid_fiscal_document_exception_js_1.InvalidFiscalDocumentException(`Número de documento inválido: "${raw}"`);
        }
        return new DocumentNo(value);
    }
    get value() {
        return this.props.value;
    }
}
exports.DocumentNo = DocumentNo;
//# sourceMappingURL=document-no.vo.js.map