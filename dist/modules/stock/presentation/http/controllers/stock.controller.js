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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockController = void 0;
const common_1 = require("@nestjs/common");
const authorization_1 = require("@nestjs/authorization");
const adjust_stock_use_case_js_1 = require("../../../application/use-cases/adjust-stock/adjust-stock.use-case.js");
const list_stock_items_use_case_js_1 = require("../../../application/use-cases/list-stock-items/list-stock-items.use-case.js");
const list_stock_movements_use_case_js_1 = require("../../../application/use-cases/list-stock-movements/list-stock-movements.use-case.js");
const register_stock_movement_use_case_js_1 = require("../../../application/use-cases/register-stock-movement/register-stock-movement.use-case.js");
const set_minimum_quantity_use_case_js_1 = require("../../../application/use-cases/set-minimum-quantity/set-minimum-quantity.use-case.js");
const list_stock_movements_request_js_1 = require("../dtos/requests/list-stock-movements.request.js");
const stock_request_js_1 = require("../dtos/requests/stock.request.js");
const stock_policy_js_1 = require("../policies/stock.policy.js");
let StockController = class StockController {
    registerStockMovement;
    adjustStock;
    setMinimumQuantity;
    listStockItems;
    listStockMovements;
    constructor(registerStockMovement, adjustStock, setMinimumQuantity, listStockItems, listStockMovements) {
        this.registerStockMovement = registerStockMovement;
        this.adjustStock = adjustStock;
        this.setMinimumQuantity = setMinimumQuantity;
        this.listStockItems = listStockItems;
        this.listStockMovements = listStockMovements;
    }
    async listItems() {
        return this.listStockItems.execute();
    }
    async listMovements(query) {
        return this.listStockMovements.execute({
            productId: query.productId,
            type: query.type,
            fromDate: query.fromDate,
            toDate: query.toDate,
        });
    }
    async registerMovement(body) {
        const result = await this.registerStockMovement.execute(body);
        return {
            movementId: result.movementId,
            resultingQuantity: result.resultingQuantity,
        };
    }
    async adjust(body) {
        const result = await this.adjustStock.execute(body);
        return {
            movementId: result.movementId,
            resultingQuantity: result.resultingQuantity,
        };
    }
    async setMinimum(body) {
        await this.setMinimumQuantity.execute(body);
    }
};
exports.StockController = StockController;
__decorate([
    (0, common_1.Get)('items'),
    authorization_1.Can.Anyone(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], StockController.prototype, "listItems", null);
__decorate([
    (0, common_1.Get)('movements'),
    authorization_1.Can.Anyone(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [list_stock_movements_request_js_1.ListStockMovementsQueryDto]),
    __metadata("design:returntype", Promise)
], StockController.prototype, "listMovements", null);
__decorate([
    (0, common_1.Post)('movements'),
    (0, authorization_1.Can)(stock_policy_js_1.StockPolicy, 'manage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [stock_request_js_1.RegisterStockMovementDto]),
    __metadata("design:returntype", Promise)
], StockController.prototype, "registerMovement", null);
__decorate([
    (0, common_1.Post)('adjustments'),
    (0, common_1.HttpCode)(200),
    (0, authorization_1.Can)(stock_policy_js_1.StockPolicy, 'manage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [stock_request_js_1.AdjustStockDto]),
    __metadata("design:returntype", Promise)
], StockController.prototype, "adjust", null);
__decorate([
    (0, common_1.Post)('minimum'),
    (0, common_1.HttpCode)(200),
    (0, authorization_1.Can)(stock_policy_js_1.StockPolicy, 'manage'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [stock_request_js_1.SetMinimumQuantityDto]),
    __metadata("design:returntype", Promise)
], StockController.prototype, "setMinimum", null);
exports.StockController = StockController = __decorate([
    (0, common_1.Controller)('stock'),
    __metadata("design:paramtypes", [register_stock_movement_use_case_js_1.RegisterStockMovementUseCase,
        adjust_stock_use_case_js_1.AdjustStockUseCase,
        set_minimum_quantity_use_case_js_1.SetMinimumQuantityUseCase,
        list_stock_items_use_case_js_1.ListStockItemsUseCase,
        list_stock_movements_use_case_js_1.ListStockMovementsUseCase])
], StockController);
//# sourceMappingURL=stock.controller.js.map