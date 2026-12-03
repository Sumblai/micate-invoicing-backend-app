"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompanyVatNumber = void 0;
const value_object_base_js_1 = require("../../../../core/domain/value-object.base.js");
const VAT_PATTERN = /^\d{10,15}$/;
class CompanyVatNumber extends value_object_base_js_1.ValueObject {
    constructor(value) {
        super({ value });
    }
    static create(raw) {
        const value = raw.trim();
        if (!VAT_PATTERN.test(value)) {
            throw new Error(`NIF inválido: "${raw}"`);
        }
        return new CompanyVatNumber(value);
    }
    get value() {
        return this.props.value;
    }
}
exports.CompanyVatNumber = CompanyVatNumber;
//# sourceMappingURL=company-vat-number.vo.js.map