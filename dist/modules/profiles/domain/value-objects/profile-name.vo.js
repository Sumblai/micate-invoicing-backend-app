"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfileName = void 0;
const value_object_base_js_1 = require("../../../../core/domain/value-object.base.js");
class ProfileName extends value_object_base_js_1.ValueObject {
    constructor(value) {
        super({ value });
    }
    static create(raw) {
        const value = raw.trim();
        if (value.length < 2 || value.length > 60) {
            throw new Error(`Nome de perfil inválido: "${raw}"`);
        }
        return new ProfileName(value);
    }
    get value() {
        return this.props.value;
    }
}
exports.ProfileName = ProfileName;
//# sourceMappingURL=profile-name.vo.js.map