"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompanyNotFoundException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class CompanyNotFoundException extends domain_exception_js_1.DomainException {
    code = 'COMPANY_NOT_FOUND';
    constructor() {
        super('Empresa ainda não configurada');
    }
}
exports.CompanyNotFoundException = CompanyNotFoundException;
//# sourceMappingURL=company-not-found.exception.js.map