"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockModule = void 0;
const common_1 = require("@nestjs/common");
const catalog_module_js_1 = require("../catalog/catalog.module.js");
const sales_module_js_1 = require("../sales/sales.module.js");
const adjust_stock_use_case_js_1 = require("./application/use-cases/adjust-stock/adjust-stock.use-case.js");
const list_stock_items_use_case_js_1 = require("./application/use-cases/list-stock-items/list-stock-items.use-case.js");
const list_stock_movements_use_case_js_1 = require("./application/use-cases/list-stock-movements/list-stock-movements.use-case.js");
const register_stock_movement_use_case_js_1 = require("./application/use-cases/register-stock-movement/register-stock-movement.use-case.js");
const set_minimum_quantity_use_case_js_1 = require("./application/use-cases/set-minimum-quantity/set-minimum-quantity.use-case.js");
const stock_item_repository_js_1 = require("./domain/repositories/stock-item.repository.js");
const stock_movement_repository_js_1 = require("./domain/repositories/stock-movement.repository.js");
const stock_item_repository_impl_js_1 = require("./infrastructure/persistence/repositories/stock-item.repository.impl.js");
const stock_movement_repository_impl_js_1 = require("./infrastructure/persistence/repositories/stock-movement.repository.impl.js");
const sale_stock_handler_js_1 = require("./infrastructure/services/sale-stock.handler.js");
const stock_controller_js_1 = require("./presentation/http/controllers/stock.controller.js");
const stock_policy_js_1 = require("./presentation/http/policies/stock.policy.js");
let StockModule = class StockModule {
};
exports.StockModule = StockModule;
exports.StockModule = StockModule = __decorate([
    (0, common_1.Module)({
        imports: [catalog_module_js_1.CatalogModule, (0, common_1.forwardRef)(() => sales_module_js_1.SalesModule)],
        controllers: [stock_controller_js_1.StockController],
        providers: [
            register_stock_movement_use_case_js_1.RegisterStockMovementUseCase,
            adjust_stock_use_case_js_1.AdjustStockUseCase,
            set_minimum_quantity_use_case_js_1.SetMinimumQuantityUseCase,
            list_stock_items_use_case_js_1.ListStockItemsUseCase,
            list_stock_movements_use_case_js_1.ListStockMovementsUseCase,
            stock_item_repository_impl_js_1.StockItemRepositoryImpl,
            stock_movement_repository_impl_js_1.StockMovementRepositoryImpl,
            { provide: stock_item_repository_js_1.STOCK_ITEM_REPOSITORY, useExisting: stock_item_repository_impl_js_1.StockItemRepositoryImpl },
            {
                provide: stock_movement_repository_js_1.STOCK_MOVEMENT_REPOSITORY,
                useExisting: stock_movement_repository_impl_js_1.StockMovementRepositoryImpl,
            },
            sale_stock_handler_js_1.SaleStockHandler,
            stock_policy_js_1.StockPolicy,
        ],
        exports: [
            stock_item_repository_js_1.STOCK_ITEM_REPOSITORY,
            stock_movement_repository_js_1.STOCK_MOVEMENT_REPOSITORY,
            register_stock_movement_use_case_js_1.RegisterStockMovementUseCase,
            list_stock_items_use_case_js_1.ListStockItemsUseCase,
            list_stock_movements_use_case_js_1.ListStockMovementsUseCase,
        ],
    })
], StockModule);
//# sourceMappingURL=stock.module.js.map