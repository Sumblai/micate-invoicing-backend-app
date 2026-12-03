"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FiscalSeries = void 0;
const aggregate_root_base_js_1 = require("../../../../core/domain/aggregate-root.base.js");
const document_no_vo_js_1 = require("../value-objects/document-no.vo.js");
const series_exhausted_exception_js_1 = require("../exceptions/series-exhausted.exception.js");
class FiscalSeries extends aggregate_root_base_js_1.AggregateRoot {
    props;
    _id;
    constructor(props, _id) {
        super();
        this.props = props;
        this._id = _id;
    }
    static create(input) {
        return new FiscalSeries({
            companyId: input.companyId,
            establishmentNumber: input.establishmentNumber,
            seriesYear: input.seriesYear ?? new Date().getFullYear(),
            documentType: input.documentType,
            code: input.code.trim(),
            contingency: input.contingency ?? false,
            status: 'ACTIVE',
            nextNumber: 1,
            createdAt: new Date(),
        }, input.id);
    }
    static rehydrate(props, id) {
        return new FiscalSeries(props, id);
    }
    allocateDocumentNo() {
        if (this.props.status !== 'ACTIVE') {
            throw new series_exhausted_exception_js_1.SeriesExhaustedException(this.props.code);
        }
        const sequence = this.props.nextNumber;
        this.props.nextNumber = sequence + 1;
        return {
            documentNo: document_no_vo_js_1.DocumentNo.create(this.props.documentType, this.props.code, sequence),
            sequence,
        };
    }
    close() {
        this.props.status = 'CLOSED';
    }
    get id() {
        return this._id;
    }
    get state() {
        return this.props;
    }
}
exports.FiscalSeries = FiscalSeries;
//# sourceMappingURL=fiscal-series.entity.js.map