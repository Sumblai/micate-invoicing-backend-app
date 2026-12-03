"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequestFiscalSeriesDto = exports.IssueCreditNoteDto = exports.IssueDocumentDto = exports.DocumentCustomerDto = exports.DocumentLineDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const document_type_enum_js_1 = require("../../../../domain/enums/document-type.enum.js");
class DocumentLineDto {
    productCode;
    description;
    quantity;
    unitPrice;
    discountAmount;
    taxPercentage;
    taxExemptionCode;
    taxExemptionReason;
}
exports.DocumentLineDto = DocumentLineDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(30),
    __metadata("design:type", String)
], DocumentLineDto.prototype, "productCode", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], DocumentLineDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 3 }),
    (0, class_validator_1.Min)(0.001),
    __metadata("design:type", Number)
], DocumentLineDto.prototype, "quantity", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], DocumentLineDto.prototype, "unitPrice", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], DocumentLineDto.prototype, "discountAmount", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], DocumentLineDto.prototype, "taxPercentage", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(30),
    __metadata("design:type", String)
], DocumentLineDto.prototype, "taxExemptionCode", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], DocumentLineDto.prototype, "taxExemptionReason", void 0);
class DocumentCustomerDto {
    taxID;
    country;
    name;
}
exports.DocumentCustomerDto = DocumentCustomerDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(15),
    __metadata("design:type", String)
], DocumentCustomerDto.prototype, "taxID", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(2),
    __metadata("design:type", String)
], DocumentCustomerDto.prototype, "country", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], DocumentCustomerDto.prototype, "name", void 0);
class IssueDocumentDto {
    documentType;
    saleId;
    establishmentNumber;
    customer;
    lines;
    reason;
    referenceDocumentNo;
}
exports.IssueDocumentDto = IssueDocumentDto;
__decorate([
    (0, class_validator_1.IsEnum)(document_type_enum_js_1.DocumentType),
    __metadata("design:type", String)
], IssueDocumentDto.prototype, "documentType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], IssueDocumentDto.prototype, "saleId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(20),
    __metadata("design:type", String)
], IssueDocumentDto.prototype, "establishmentNumber", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => DocumentCustomerDto),
    __metadata("design:type", DocumentCustomerDto)
], IssueDocumentDto.prototype, "customer", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => DocumentLineDto),
    __metadata("design:type", Array)
], IssueDocumentDto.prototype, "lines", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], IssueDocumentDto.prototype, "reason", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(60),
    __metadata("design:type", String)
], IssueDocumentDto.prototype, "referenceDocumentNo", void 0);
class IssueCreditNoteDto {
    baseDocumentNo;
    reason;
}
exports.IssueCreditNoteDto = IssueCreditNoteDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(8),
    (0, class_validator_1.MaxLength)(60),
    __metadata("design:type", String)
], IssueCreditNoteDto.prototype, "baseDocumentNo", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(3),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], IssueCreditNoteDto.prototype, "reason", void 0);
class RequestFiscalSeriesDto {
    documentType;
    establishmentNumber;
    contingency;
}
exports.RequestFiscalSeriesDto = RequestFiscalSeriesDto;
__decorate([
    (0, class_validator_1.IsEnum)(document_type_enum_js_1.DocumentType),
    __metadata("design:type", String)
], RequestFiscalSeriesDto.prototype, "documentType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(20),
    __metadata("design:type", String)
], RequestFiscalSeriesDto.prototype, "establishmentNumber", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], RequestFiscalSeriesDto.prototype, "contingency", void 0);
//# sourceMappingURL=fiscal-document.request.js.map