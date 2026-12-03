"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Money = void 0;
const value_object_base_js_1 = require("../../../../core/domain/value-object.base.js");
class Money extends value_object_base_js_1.ValueObject {
    constructor(value) {
        super({ value });
    }
    static of(raw) {
        if (!Number.isFinite(raw) || raw < 0) {
            throw new Error(`Valor monetário inválido: ${raw}`);
        }
        if (Math.round(raw * 100) !== raw * 100) {
            throw new Error(`Valor monetário com mais de 2 casas decimais: ${raw}`);
        }
        return new Money(raw);
    }
    get value() {
        return this.props.value;
    }
}
exports.Money = Money;
//# sourceMappingURL=money.vo.js.map