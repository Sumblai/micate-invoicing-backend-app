"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FiscalDocumentPersistenceMapper = void 0;
const fiscal_document_entity_js_1 = require("../../../domain/entities/fiscal-document.entity.js");
const document_no_vo_js_1 = require("../../../domain/value-objects/document-no.vo.js");
class FiscalDocumentPersistenceMapper {
    static toDomain(row) {
        const props = {
            seriesId: row.seriesId,
            documentType: row.documentType,
            documentNo: document_no_vo_js_1.DocumentNo.fromString(row.documentNo),
            documentStatus: row.documentStatus,
            rejectedDocumentNo: row.rejectedDocumentNo,
            saleId: row.saleId,
            companyId: row.companyId,
            establishmentNumber: row.establishmentNumber,
            customerTaxID: row.customerTaxID,
            customerCountry: row.customerCountry,
            customerName: row.customerName,
            documentDate: row.documentDate,
            lines: (row.lines ?? []).map((line) => this.lineToDomain(line)),
            netTotal: Number(row.netTotal),
            taxPayable: Number(row.taxPayable),
            grossTotal: Number(row.grossTotal),
            reason: row.reason,
            referenceDocumentNo: row.referenceDocumentNo,
            previousHash: row.previousHash,
            hash: row.hash,
            jwsDocumentSignature: row.jwsDocumentSignature,
            issuanceMode: row.issuanceMode,
            submissionUuid: row.submissionUuid,
            requestId: row.requestId,
            agtStatus: row.agtStatus,
            agtError: row.agtError,
            issuedAt: row.issuedAt,
            submittedAt: row.submittedAt,
            validatedAt: row.validatedAt,
        };
        return fiscal_document_entity_js_1.FiscalDocument.rehydrate(props, row.id);
    }
    static lineToDomain(row) {
        return {
            lineNumber: row.lineNumber,
            productCode: row.productCode,
            description: row.description,
            quantity: Number(row.quantity),
            unitPrice: Number(row.unitPrice),
            taxType: row.taxType,
            taxPercentage: Number(row.taxPercentage),
            taxExemptionCode: row.taxExemptionCode,
            taxExemptionReason: row.taxExemptionReason,
            discountAmount: Number(row.discountAmount),
            netAmount: Number(row.netAmount),
            taxAmount: Number(row.taxAmount),
        };
    }
}
exports.FiscalDocumentPersistenceMapper = FiscalDocumentPersistenceMapper;
//# sourceMappingURL=fiscal-document.persistence.mapper.js.map