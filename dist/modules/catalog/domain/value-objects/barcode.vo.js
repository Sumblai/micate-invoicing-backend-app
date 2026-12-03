"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Barcode = void 0;
const value_object_base_js_1 = require("../../../../core/domain/value-object.base.js");
const BARCODE_PATTERN = /^\d{8,14}$/;
class Barcode extends value_object_base_js_1.ValueObject {
    constructor(value) {
        super({ value });
    }
    static create(raw) {
        const value = raw.trim();
        if (!BARCODE_PATTERN.test(value)) {
            throw new Error(`Código de barras inválido: "${raw}"`);
        }
        return new Barcode(value);
    }
    get value() {
        return this.props.value;
    }
}
exports.Barcode = Barcode;
//# sourceMappingURL=barcode.vo.js.map