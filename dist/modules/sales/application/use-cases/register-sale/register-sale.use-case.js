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
exports.RegisterSaleUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const id_generator_port_js_1 = require("../../../../../core/application/ports/id-generator.port.js");
const outbox_port_js_1 = require("../../../../../core/application/ports/outbox.port.js");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const index_js_1 = require("../../../../catalog/index.js");
const index_js_2 = require("../../../../stock/index.js");
const cash_exceptions_js_1 = require("../../../../cash/domain/exceptions/cash.exceptions.js");
const cash_repository_js_1 = require("../../../../cash/domain/repositories/cash.repository.js");
const sale_entity_js_1 = require("../../../domain/entities/sale.entity.js");
const sale_not_found_exception_js_1 = require("../../../domain/exceptions/sale-not-found.exception.js");
const sale_repository_js_1 = require("../../../domain/repositories/sale.repository.js");
let RegisterSaleUseCase = class RegisterSaleUseCase {
    sales;
    products;
    stockItems;
    cashRegisters;
    unitOfWork;
    outbox;
    ids;
    context;
    constructor(sales, products, stockItems, cashRegisters, unitOfWork, outbox, ids, context) {
        this.sales = sales;
        this.products = products;
        this.stockItems = stockItems;
        this.cashRegisters = cashRegisters;
        this.unitOfWork = unitOfWork;
        this.outbox = outbox;
        this.ids = ids;
        this.context = context;
    }
    async execute(input) {
        const companyId = this.context.requireUser().companyId;
        const openRegister = await this.cashRegisters.findOpen(companyId);
        if (!openRegister) {
            throw new cash_exceptions_js_1.CashRegisterNotOpenException('Não é possível registar vendas com o caixa fechado — abra o caixa primeiro');
        }
        const lines = [];
        for (const line of input.lines) {
            const product = await this.products.findById(line.productId, companyId);
            if (!product)
                throw new index_js_1.ProductNotFoundException(line.productId);
            const item = await this.stockItems.findByProductId(line.productId, companyId);
            const available = item?.state.quantity.value ?? 0;
            if (available < line.quantity) {
                throw new index_js_2.InsufficientStockException(line.productId, available, line.quantity);
            }
            lines.push({
                productId: line.productId,
                productCode: product.state.code.value,
                description: product.state.name,
                quantity: line.quantity,
                unitPrice: line.unitPrice ?? product.state.salePrice.value,
                discountPercentage: line.discountPercentage,
            });
        }
        const sale = sale_entity_js_1.Sale.register({
            id: this.ids.generate(),
            companyId,
            operatorId: input.operatorId,
            customerId: input.customerId ?? null,
            lines,
            paymentMethod: input.paymentMethod,
            amountPaid: input.amountPaid,
        });
        await this.unitOfWork.runInTransaction(async (ctx) => {
            await this.sales.save(sale, ctx);
            await this.outbox.record(sale.pullDomainEvents(), ctx);
        });
        const saved = await this.sales.findById(sale.id, companyId);
        if (!saved)
            throw new sale_not_found_exception_js_1.SaleNotFoundException(sale.id);
        return saved;
    }
};
exports.RegisterSaleUseCase = RegisterSaleUseCase;
exports.RegisterSaleUseCase = RegisterSaleUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(sale_repository_js_1.SALE_REPOSITORY)),
    __param(1, (0, common_1.Inject)(index_js_1.PRODUCT_REPOSITORY)),
    __param(2, (0, common_1.Inject)(index_js_2.STOCK_ITEM_REPOSITORY)),
    __param(3, (0, common_1.Inject)(cash_repository_js_1.CASH_REGISTER_REPOSITORY)),
    __param(4, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(5, (0, common_1.Inject)(outbox_port_js_1.OUTBOX_PORT)),
    __param(6, (0, common_1.Inject)(id_generator_port_js_1.ID_GENERATOR_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, Object, Object, Object, authentication_1.AuthenticationContext])
], RegisterSaleUseCase);
//# sourceMappingURL=register-sale.use-case.js.map