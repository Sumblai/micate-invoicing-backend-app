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
exports.ListStockMovementsUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const index_js_1 = require("../../../../catalog/index.js");
const stock_movement_repository_js_1 = require("../../../domain/repositories/stock-movement.repository.js");
let ListStockMovementsUseCase = class ListStockMovementsUseCase {
    stockMovements;
    products;
    context;
    constructor(stockMovements, products, context) {
        this.stockMovements = stockMovements;
        this.products = products;
        this.context = context;
    }
    async execute(input) {
        const companyId = this.context.requireUser().companyId;
        const [movements, products] = await Promise.all([
            this.stockMovements.findAll(companyId, {
                productId: input.productId,
                type: input.type,
                fromDate: input.fromDate,
                toDate: input.toDate,
            }),
            this.products.findAll(companyId),
        ]);
        const productsById = new Map(products.map((p) => [p.id, p]));
        return movements.map((movement) => {
            const state = movement.state;
            const product = productsById.get(state.productId);
            return {
                id: movement.id,
                productId: state.productId,
                productCode: product?.state.code.value ?? '',
                productName: product?.state.name ?? '',
                type: state.type,
                quantity: state.quantity.value,
                reason: state.reason,
                userId: state.userId,
                createdAt: state.createdAt,
            };
        });
    }
};
exports.ListStockMovementsUseCase = ListStockMovementsUseCase;
exports.ListStockMovementsUseCase = ListStockMovementsUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(stock_movement_repository_js_1.STOCK_MOVEMENT_REPOSITORY)),
    __param(1, (0, common_1.Inject)(index_js_1.PRODUCT_REPOSITORY)),
    __metadata("design:paramtypes", [Object, Object, authentication_1.AuthenticationContext])
], ListStockMovementsUseCase);
//# sourceMappingURL=list-stock-movements.use-case.js.map