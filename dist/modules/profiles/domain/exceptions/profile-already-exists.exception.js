"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfileAlreadyExistsException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class ProfileAlreadyExistsException extends domain_exception_js_1.DomainException {
    code = 'PROFILE_ALREADY_EXISTS';
    constructor(name) {
        super(`Já existe um perfil com o nome "${name}"`);
    }
}
exports.ProfileAlreadyExistsException = ProfileAlreadyExistsException;
//# sourceMappingURL=profile-already-exists.exception.js.map