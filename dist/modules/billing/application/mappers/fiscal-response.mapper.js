"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FiscalResponseMapper = void 0;
class FiscalResponseMapper {
    static toResponse(document) {
        const state = document.state;
        return {
            id: document.id,
            seriesId: state.seriesId,
            documentType: state.documentType,
            documentNo: state.documentNo.value,
            documentStatus: state.documentStatus,
            rejectedDocumentNo: state.rejectedDocumentNo,
            saleId: state.saleId,
            establishmentNumber: state.establishmentNumber,
            customer: {
                taxID: state.customerTaxID,
                country: state.customerCountry,
                name: state.customerName,
            },
            documentDate: state.documentDate,
            lines: state.lines.map((line) => ({
                lineNumber: line.lineNumber,
                productCode: line.productCode,
                description: line.description,
                quantity: line.quantity,
                unitPrice: line.unitPrice,
                taxType: line.taxType,
                taxPercentage: line.taxPercentage,
                taxExemptionCode: line.taxExemptionCode,
                taxExemptionReason: line.taxExemptionReason,
                discountAmount: line.discountAmount,
                netAmount: line.netAmount,
                taxAmount: line.taxAmount,
            })),
            netTotal: state.netTotal,
            taxPayable: state.taxPayable,
            grossTotal: state.grossTotal,
            reason: state.reason,
            referenceDocumentNo: state.referenceDocumentNo,
            hash: state.hash,
            previousHash: state.previousHash,
            jwsDocumentSignature: state.jwsDocumentSignature,
            issuanceMode: state.issuanceMode,
            agtStatus: state.agtStatus,
            agtError: state.agtError,
            requestId: state.requestId,
            issuedAt: state.issuedAt,
            submittedAt: state.submittedAt,
            validatedAt: state.validatedAt,
        };
    }
    static toResponseList(documents) {
        return documents.map((document) => this.toResponse(document));
    }
    static toSeriesResponse(series) {
        const state = series.state;
        return {
            id: series.id,
            code: state.code,
            documentType: state.documentType,
            seriesYear: state.seriesYear,
            establishmentNumber: state.establishmentNumber,
            contingency: state.contingency,
            status: state.status,
            nextNumber: state.nextNumber,
            createdAt: state.createdAt,
        };
    }
    static toSeriesResponseList(series) {
        return series.map((item) => this.toSeriesResponse(item));
    }
}
exports.FiscalResponseMapper = FiscalResponseMapper;
//# sourceMappingURL=fiscal-response.mapper.js.map