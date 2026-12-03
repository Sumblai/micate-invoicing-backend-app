"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EstablishmentAlreadyExistsException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class EstablishmentAlreadyExistsException extends domain_exception_js_1.DomainException {
    code = 'ESTABLISHMENT_ALREADY_EXISTS';
    constructor(code) {
        super(`Já existe um estabelecimento com o código "${code}"`);
    }
}
exports.EstablishmentAlreadyExistsException = EstablishmentAlreadyExistsException;
//# sourceMappingURL=establishment-already-exists.exception.js.map