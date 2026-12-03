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
exports.ListProductsQueryDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const product_type_enum_js_1 = require("../../../../domain/enums/product-type.enum.js");
class ListProductsQueryDto {
    search;
    categoryId;
    productType;
    active;
}
exports.ListProductsQueryDto = ListProductsQueryDto;
__decorate([
    (0, class_validator_1.ValidateIf)((_, value) => value !== undefined),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], ListProductsQueryDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_, value) => value !== undefined),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], ListProductsQueryDto.prototype, "categoryId", void 0);
__decorate([
    (0, class_validator_1.ValidateIf)((_, value) => value !== undefined),
    (0, class_validator_1.IsEnum)(product_type_enum_js_1.ProductType),
    __metadata("design:type", String)
], ListProductsQueryDto.prototype, "productType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value === true || value === 'true'),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], ListProductsQueryDto.prototype, "active", void 0);
//# sourceMappingURL=list-products.request.js.map