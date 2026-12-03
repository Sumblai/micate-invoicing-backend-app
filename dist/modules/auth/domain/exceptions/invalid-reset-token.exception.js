"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvalidResetTokenException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class InvalidResetTokenException extends domain_exception_js_1.DomainException {
    code = 'INVALID_TOKEN';
    constructor() {
        super('Token de recuperação inválido ou expirado');
    }
}
exports.InvalidResetTokenException = InvalidResetTokenException;
//# sourceMappingURL=invalid-reset-token.exception.js.map