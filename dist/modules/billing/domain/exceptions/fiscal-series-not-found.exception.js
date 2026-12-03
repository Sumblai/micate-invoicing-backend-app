"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FiscalSeriesNotFoundException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class FiscalSeriesNotFoundException extends domain_exception_js_1.DomainException {
    code = 'FISCAL_SERIES_NOT_FOUND';
    constructor(documentType) {
        super(documentType
            ? `Série fiscal não disponível para o tipo ${documentType}`
            : 'Série fiscal não encontrada');
    }
}
exports.FiscalSeriesNotFoundException = FiscalSeriesNotFoundException;
//# sourceMappingURL=fiscal-series-not-found.exception.js.map