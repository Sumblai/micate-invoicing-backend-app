"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaxCalculatorService = exports.DEFAULT_VAT_RATE = void 0;
const common_1 = require("@nestjs/common");
const invalid_fiscal_document_exception_js_1 = require("../exceptions/invalid-fiscal-document.exception.js");
exports.DEFAULT_VAT_RATE = 14;
function round2(value) {
    return Math.round((value + Number.EPSILON) * 100) / 100;
}
let TaxCalculatorService = class TaxCalculatorService {
    calculate(lines) {
        const results = lines.map((line) => {
            const discount = line.discountAmount ?? 0;
            const grossAmount = round2(line.quantity * line.unitPrice - discount);
            const isExempt = line.taxExemptionReason !== undefined || line.taxExemptionCode !== undefined;
            const taxPercentage = isExempt ? 0 : (line.taxPercentage ?? exports.DEFAULT_VAT_RATE);
            if (isExempt && !line.taxExemptionReason?.trim()) {
                throw new invalid_fiscal_document_exception_js_1.InvalidFiscalDocumentException('A isenção de imposto exige motivo com indicação da norma legal ' +
                    '(art. 10.º f) do DP 71/25)');
            }
            const netAmount = round2(grossAmount / (1 + taxPercentage / 100));
            const taxAmount = round2(grossAmount - netAmount);
            return {
                quantity: line.quantity,
                unitPrice: line.unitPrice,
                discountAmount: discount,
                taxPercentage,
                taxExemptionCode: line.taxExemptionCode ?? null,
                taxExemptionReason: line.taxExemptionReason ?? null,
                netAmount,
                taxAmount,
                grossAmount,
            };
        });
        return {
            lines: results,
            netTotal: round2(results.reduce((sum, l) => sum + l.netAmount, 0)),
            taxPayable: round2(results.reduce((sum, l) => sum + l.taxAmount, 0)),
            grossTotal: round2(results.reduce((sum, l) => sum + l.grossAmount, 0)),
        };
    }
};
exports.TaxCalculatorService = TaxCalculatorService;
exports.TaxCalculatorService = TaxCalculatorService = __decorate([
    (0, common_1.Injectable)()
], TaxCalculatorService);
//# sourceMappingURL=tax-calculator.domain.service.js.map