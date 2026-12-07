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
exports.RegisterCashMovementDto = exports.CloseCashRegisterDto = exports.OpenCashRegisterDto = void 0;
const class_validator_1 = require("class-validator");
const cash_movement_kind_enum_js_1 = require("../../../../domain/enums/cash-movement-kind.enum.js");
class OpenCashRegisterDto {
    openedBy;
    openingAmount;
}
exports.OpenCashRegisterDto = OpenCashRegisterDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], OpenCashRegisterDto.prototype, "openedBy", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], OpenCashRegisterDto.prototype, "openingAmount", void 0);
class CloseCashRegisterDto {
    closedBy;
    closingAmount;
}
exports.CloseCashRegisterDto = CloseCashRegisterDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CloseCashRegisterDto.prototype, "closedBy", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CloseCashRegisterDto.prototype, "closingAmount", void 0);
class RegisterCashMovementDto {
    kind;
    amount;
    description;
    userId;
    referenceId;
}
exports.RegisterCashMovementDto = RegisterCashMovementDto;
__decorate([
    (0, class_validator_1.IsEnum)(cash_movement_kind_enum_js_1.CashMovementKind),
    (0, class_validator_1.IsNotIn)([cash_movement_kind_enum_js_1.CashMovementKind.SALE_IN], {
        message: 'O movimento de venda (SALE_IN) é gerado automaticamente pelo sistema e não pode ser registado manualmente',
    }),
    __metadata("design:type", String)
], RegisterCashMovementDto.prototype, "kind", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0.01),
    __metadata("design:type", Number)
], RegisterCashMovementDto.prototype, "amount", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(2),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], RegisterCashMovementDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], RegisterCashMovementDto.prototype, "userId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(60),
    __metadata("design:type", String)
], RegisterCashMovementDto.prototype, "referenceId", void 0);
//# sourceMappingURL=cash.request.js.map