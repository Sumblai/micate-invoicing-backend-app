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
exports.SetMinimumQuantityUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const id_generator_port_js_1 = require("../../../../../core/application/ports/id-generator.port.js");
const outbox_port_js_1 = require("../../../../../core/application/ports/outbox.port.js");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const find_product_by_id_use_case_js_1 = require("../../../../catalog/application/use-cases/find-product-by-id/find-product-by-id.use-case.js");
const stock_item_entity_js_1 = require("../../../domain/entities/stock-item.entity.js");
const stock_item_repository_js_1 = require("../../../domain/repositories/stock-item.repository.js");
const quantity_vo_js_1 = require("../../../domain/value-objects/quantity.vo.js");
let SetMinimumQuantityUseCase = class SetMinimumQuantityUseCase {
    stockItems;
    unitOfWork;
    outbox;
    ids;
    findProductById;
    context;
    constructor(stockItems, unitOfWork, outbox, ids, findProductById, context) {
        this.stockItems = stockItems;
        this.unitOfWork = unitOfWork;
        this.outbox = outbox;
        this.ids = ids;
        this.findProductById = findProductById;
        this.context = context;
    }
    async execute(input) {
        const companyId = this.context.requireUser().companyId;
        await this.findProductById.execute({ id: input.productId, companyId });
        let item = await this.stockItems.findByProductId(input.productId, companyId);
        if (!item) {
            item = stock_item_entity_js_1.StockItem.create({
                id: this.ids.generate(),
                companyId,
                productId: input.productId,
            });
        }
        item.setMinQuantity(quantity_vo_js_1.Quantity.of(input.minQuantity));
        await this.unitOfWork.runInTransaction(async (ctx) => {
            await this.stockItems.save(item, ctx);
            await this.outbox.record(item.pullDomainEvents(), ctx);
        });
    }
};
exports.SetMinimumQuantityUseCase = SetMinimumQuantityUseCase;
exports.SetMinimumQuantityUseCase = SetMinimumQuantityUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(stock_item_repository_js_1.STOCK_ITEM_REPOSITORY)),
    __param(1, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(2, (0, common_1.Inject)(outbox_port_js_1.OUTBOX_PORT)),
    __param(3, (0, common_1.Inject)(id_generator_port_js_1.ID_GENERATOR_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, find_product_by_id_use_case_js_1.FindProductByIdUseCase,
        authentication_1.AuthenticationContext])
], SetMinimumQuantityUseCase);
//# sourceMappingURL=set-minimum-quantity.use-case.js.map