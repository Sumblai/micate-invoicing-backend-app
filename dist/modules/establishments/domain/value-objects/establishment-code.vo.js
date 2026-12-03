"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EstablishmentCode = void 0;
const value_object_base_js_1 = require("../../../../core/domain/value-object.base.js");
class EstablishmentCode extends value_object_base_js_1.ValueObject {
    constructor(value) {
        super({ value });
    }
    static create(raw) {
        const value = raw.trim();
        if (value.length < 1 || value.length > 20) {
            throw new Error(`Código de estabelecimento inválido: "${raw}"`);
        }
        return new EstablishmentCode(value);
    }
    get value() {
        return this.props.value;
    }
}
exports.EstablishmentCode = EstablishmentCode;
//# sourceMappingURL=establishment-code.vo.js.map