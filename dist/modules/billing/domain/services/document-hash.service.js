"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentHashService = void 0;
const node_crypto_1 = require("node:crypto");
class DocumentHashService {
    compute(document, previousHash) {
        const canonical = [
            previousHash ?? '',
            document.documentNo,
            document.taxRegistrationNumber,
            document.documentType,
            document.documentDate,
            document.customerTaxID,
            document.customerCountry,
            document.companyName,
            document.netTotal.toFixed(2),
            document.taxPayable.toFixed(2),
            document.grossTotal.toFixed(2),
        ].join('|');
        return (0, node_crypto_1.createHash)('sha256').update(canonical).digest('hex');
    }
    verify(document, previousHash, hash) {
        return this.compute(document, previousHash) === hash;
    }
}
exports.DocumentHashService = DocumentHashService;
//# sourceMappingURL=document-hash.service.js.map