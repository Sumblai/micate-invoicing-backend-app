"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeriesExhaustedException = void 0;
const domain_exception_js_1 = require("../../../../core/domain/exceptions/domain-exception.js");
class SeriesExhaustedException extends domain_exception_js_1.DomainException {
    code = 'SERIES_EXHAUSTED';
    constructor(seriesCode) {
        super(`A série "${seriesCode}" está esgotada ou fechada`);
    }
}
exports.SeriesExhaustedException = SeriesExhaustedException;
//# sourceMappingURL=series-exhausted.exception.js.map