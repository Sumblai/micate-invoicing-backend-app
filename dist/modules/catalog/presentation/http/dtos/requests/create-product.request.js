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
exports.CreateProductDto = void 0;
const class_validator_1 = require("class-validator");
const product_type_enum_js_1 = require("../../../../domain/enums/product-type.enum.js");
const unit_of_measure_enum_js_1 = require("../../../../domain/enums/unit-of-measure.enum.js");
class CreateProductDto {
    code;
    name;
    description;
    barcode;
    productType;
    unitOfMeasure;
    categoryId;
    purchasePrice;
    salePrice;
}
exports.CreateProductDto = CreateProductDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(30),
    __metadata("design:type", String)
], CreateProductDto.prototype, "code", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(2),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], CreateProductDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_, value) => value !== undefined),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], CreateProductDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_, value) => value !== undefined && value !== null),
    (0, class_validator_1.Matches)(/^\d{8,14}$/, { message: 'Código de barras inválido (8–14 dígitos)' }),
    __metadata("design:type", Object)
], CreateProductDto.prototype, "barcode", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(product_type_enum_js_1.ProductType),
    __metadata("design:type", String)
], CreateProductDto.prototype, "productType", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(unit_of_measure_enum_js_1.UnitOfMeasure),
    __metadata("design:type", String)
], CreateProductDto.prototype, "unitOfMeasure", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_, value) => value !== undefined && value !== null),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", Object)
], CreateProductDto.prototype, "categoryId", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "purchasePrice", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "salePrice", void 0);
//# sourceMappingURL=create-product.request.js.map