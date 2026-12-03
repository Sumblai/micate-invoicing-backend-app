"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EstablishmentNotFoundException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class EstablishmentNotFoundException extends domain_exception_js_1.DomainException {
    code = 'ESTABLISHMENT_NOT_FOUND';
    constructor(identifier) {
        super(identifier
            ? `Estabelecimento não encontrado: ${identifier}`
            : 'Estabelecimento não encontrado');
    }
}
exports.EstablishmentNotFoundException = EstablishmentNotFoundException;
//# sourceMappingURL=establishment-not-found.exception.js.map