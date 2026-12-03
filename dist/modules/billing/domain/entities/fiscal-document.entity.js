"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FiscalDocument = void 0;
const aggregate_root_base_js_1 = require("../../../../core/domain/aggregate-root.base.js");
const document_type_enum_js_1 = require("../enums/document-type.enum.js");
const fiscal_document_events_js_1 = require("../events/fiscal-document.events.js");
class FiscalDocument extends aggregate_root_base_js_1.AggregateRoot {
    props;
    _id;
    constructor(props, _id) {
        super();
        this.props = props;
        this._id = _id;
    }
    static issue(input) {
        const document = new FiscalDocument({
            seriesId: input.seriesId,
            documentType: input.documentType,
            documentNo: input.documentNo,
            documentStatus: document_type_enum_js_1.DocumentStatus.NORMAL,
            rejectedDocumentNo: null,
            saleId: input.saleId ?? null,
            companyId: input.companyId,
            establishmentNumber: input.establishmentNumber,
            customerTaxID: input.customerTaxID,
            customerCountry: input.customerCountry,
            customerName: input.customerName,
            documentDate: input.documentDate,
            lines: input.lines,
            netTotal: input.netTotal,
            taxPayable: input.taxPayable,
            grossTotal: input.grossTotal,
            reason: input.reason ?? null,
            referenceDocumentNo: input.referenceDocumentNo ?? null,
            previousHash: input.previousHash,
            hash: input.hash,
            jwsDocumentSignature: input.jwsDocumentSignature,
            issuanceMode: input.issuanceMode,
            submissionUuid: null,
            requestId: null,
            agtStatus: document_type_enum_js_1.AgtDocumentStatus.PENDING,
            agtError: null,
            issuedAt: input.documentDate,
            submittedAt: null,
            validatedAt: null,
        }, input.id);
        document.raise(new fiscal_document_events_js_1.FiscalDocumentIssued(input.id, {
            documentNo: input.documentNo.value,
            documentType: input.documentType,
            grossTotal: input.grossTotal,
            saleId: input.saleId ?? null,
        }));
        if (input.issuanceMode === document_type_enum_js_1.IssuanceMode.CONTINGENCY) {
            document.raise(new fiscal_document_events_js_1.FiscalDocumentIssuedInContingency(input.id, {
                documentNo: input.documentNo.value,
                reason: 'Falha de comunicação com a AGT',
            }));
        }
        return document;
    }
    static rehydrate(props, id) {
        return new FiscalDocument(props, id);
    }
    markSubmitted(submissionUuid, requestId) {
        this.props.submissionUuid = submissionUuid;
        this.props.requestId = requestId;
        this.props.agtStatus = document_type_enum_js_1.AgtDocumentStatus.SUBMITTED;
        this.props.submittedAt = new Date();
        this.raise(new fiscal_document_events_js_1.FiscalDocumentSubmitted(this._id, {
            documentNo: this.props.documentNo.value,
            requestId,
        }));
    }
    markValidationResult(status, error) {
        if (status === 'I') {
            this.props.agtStatus = document_type_enum_js_1.AgtDocumentStatus.INVALID;
            this.props.agtError = error ?? 'Documento inválido';
            this.props.validatedAt = new Date();
            this.raise(new fiscal_document_events_js_1.FiscalDocumentRejected(this._id, {
                documentNo: this.props.documentNo.value,
                error: this.props.agtError,
            }));
            return;
        }
        this.props.agtStatus =
            status === 'V'
                ? document_type_enum_js_1.AgtDocumentStatus.VALID
                : document_type_enum_js_1.AgtDocumentStatus.VALID_WITH_PENALTY;
        this.props.agtError = null;
        this.props.validatedAt = new Date();
        this.raise(new fiscal_document_events_js_1.FiscalDocumentValidated(this._id, {
            documentNo: this.props.documentNo.value,
            status,
        }));
    }
    markSubmissionFailed(error) {
        this.props.agtError = error;
        if (this.props.issuanceMode === document_type_enum_js_1.IssuanceMode.NORMAL) {
            this.props.issuanceMode = document_type_enum_js_1.IssuanceMode.CONTINGENCY;
        }
    }
    get id() {
        return this._id;
    }
    get state() {
        return this.props;
    }
}
exports.FiscalDocument = FiscalDocument;
//# sourceMappingURL=fiscal-document.entity.js.map