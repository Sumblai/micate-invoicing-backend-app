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
var SaleStockHandler_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleStockHandler = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const register_stock_movement_use_case_js_1 = require("../../application/use-cases/register-stock-movement/register-stock-movement.use-case.js");
const movement_type_enum_js_1 = require("../../domain/enums/movement-type.enum.js");
let SaleStockHandler = SaleStockHandler_1 = class SaleStockHandler {
    registerStockMovement;
    logger = new common_1.Logger(SaleStockHandler_1.name);
    constructor(registerStockMovement) {
        this.registerStockMovement = registerStockMovement;
    }
    onSaleRegistered(event) {
        this.applyLines(event, movement_type_enum_js_1.MovementType.SALE_OUT, `Venda ${event.aggregateId}`);
    }
    onSaleCancelled(event) {
        this.applyLines(event, movement_type_enum_js_1.MovementType.RETURN_IN, `Cancelamento da venda ${event.aggregateId}`, `${event.aggregateId}:cancel`);
    }
    applyLines(event, type, reason, referenceId) {
        const payload = event.payload;
        for (const line of payload.lines ?? []) {
            void this.registerStockMovement
                .execute({
                companyId: payload.companyId,
                productId: line.productId,
                type,
                quantity: line.quantity,
                reason,
                referenceId: referenceId ?? event.aggregateId,
            })
                .catch((error) => {
                const message = error instanceof Error ? error.message : String(error);
                this.logger.error(`Falha ao actualizar stock da venda ${event.aggregateId}: ${message}`);
            });
        }
    }
};
exports.SaleStockHandler = SaleStockHandler;
__decorate([
    (0, event_emitter_1.OnEvent)('SaleRegistered'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SaleStockHandler.prototype, "onSaleRegistered", null);
__decorate([
    (0, event_emitter_1.OnEvent)('SaleCancelled'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SaleStockHandler.prototype, "onSaleCancelled", null);
exports.SaleStockHandler = SaleStockHandler = SaleStockHandler_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [register_stock_movement_use_case_js_1.RegisterStockMovementUseCase])
], SaleStockHandler);
//# sourceMappingURL=sale-stock.handler.js.map