"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfileNotFoundException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class ProfileNotFoundException extends domain_exception_js_1.DomainException {
    code = 'PROFILE_NOT_FOUND';
    constructor(identifier) {
        super(identifier
            ? `Perfil não encontrado: ${identifier}`
            : 'Perfil não encontrado');
    }
}
exports.ProfileNotFoundException = ProfileNotFoundException;
//# sourceMappingURL=profile-not-found.exception.js.map