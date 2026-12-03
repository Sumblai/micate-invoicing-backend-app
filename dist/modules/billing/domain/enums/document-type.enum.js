"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentStatus = exports.IssuanceMode = exports.AgtDocumentStatus = exports.DocumentType = void 0;
var DocumentType;
(function (DocumentType) {
    DocumentType["INVOICE"] = "FT";
    DocumentType["INVOICE_RECEIPT"] = "FR";
    DocumentType["SALES_SLIP"] = "TV";
    DocumentType["RECEIPT_ISSUED"] = "RC";
    DocumentType["RECEIPT"] = "RG";
    DocumentType["CREDIT_NOTE"] = "NC";
    DocumentType["DEBIT_NOTE"] = "ND";
    DocumentType["GLOBAL_INVOICE"] = "FG";
    DocumentType["ADVANCE_INVOICE"] = "FA";
    DocumentType["SELF_BILLING"] = "AF";
})(DocumentType || (exports.DocumentType = DocumentType = {}));
var AgtDocumentStatus;
(function (AgtDocumentStatus) {
    AgtDocumentStatus["PENDING"] = "PENDING";
    AgtDocumentStatus["SUBMITTED"] = "SUBMITTED";
    AgtDocumentStatus["VALID"] = "V";
    AgtDocumentStatus["INVALID"] = "I";
    AgtDocumentStatus["VALID_WITH_PENALTY"] = "P";
})(AgtDocumentStatus || (exports.AgtDocumentStatus = AgtDocumentStatus = {}));
var IssuanceMode;
(function (IssuanceMode) {
    IssuanceMode["NORMAL"] = "NORMAL";
    IssuanceMode["CONTINGENCY"] = "CONTINGENCY";
})(IssuanceMode || (exports.IssuanceMode = IssuanceMode = {}));
var DocumentStatus;
(function (DocumentStatus) {
    DocumentStatus["NORMAL"] = "N";
    DocumentStatus["CORRECTION"] = "C";
})(DocumentStatus || (exports.DocumentStatus = DocumentStatus = {}));
//# sourceMappingURL=document-type.enum.js.map