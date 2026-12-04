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
exports.SetMinimumQuantityDto = exports.AdjustStockDto = exports.RegisterStockMovementDto = void 0;
const class_validator_1 = require("class-validator");
const movement_type_enum_js_1 = require("../../../../domain/enums/movement-type.enum.js");
class RegisterStockMovementDto {
    productId;
    type;
    quantity;
    reason;
    userId;
}
exports.RegisterStockMovementDto = RegisterStockMovementDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], RegisterStockMovementDto.prototype, "productId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(movement_type_enum_js_1.MovementType),
    (0, class_validator_1.IsNotIn)([movement_type_enum_js_1.MovementType.SALE_OUT], {
        message: 'A saída por venda (SALE_OUT) é gerada automaticamente pelo sistema e não pode ser registada manualmente',
    }),
    __metadata("design:type", String)
], RegisterStockMovementDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 3 }),
    (0, class_validator_1.Min)(0.001),
    __metadata("design:type", Number)
], RegisterStockMovementDto.prototype, "quantity", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], RegisterStockMovementDto.prototype, "reason", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], RegisterStockMovementDto.prototype, "userId", void 0);
class AdjustStockDto {
    productId;
    countedQuantity;
    reason;
    userId;
}
exports.AdjustStockDto = AdjustStockDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], AdjustStockDto.prototype, "productId", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 3 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], AdjustStockDto.prototype, "countedQuantity", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], AdjustStockDto.prototype, "reason", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], AdjustStockDto.prototype, "userId", void 0);
class SetMinimumQuantityDto {
    productId;
    minQuantity;
}
exports.SetMinimumQuantityDto = SetMinimumQuantityDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], SetMinimumQuantityDto.prototype, "productId", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 3 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], SetMinimumQuantityDto.prototype, "minQuantity", void 0);
//# sourceMappingURL=stock.request.js.map