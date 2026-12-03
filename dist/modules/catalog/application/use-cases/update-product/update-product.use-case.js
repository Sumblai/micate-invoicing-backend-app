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
exports.UpdateProductUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const outbox_port_js_1 = require("../../../../../core/application/ports/outbox.port.js");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const product_already_exists_exception_js_1 = require("../../../domain/exceptions/product-already-exists.exception.js");
const product_not_found_exception_js_1 = require("../../../domain/exceptions/product-not-found.exception.js");
const product_repository_js_1 = require("../../../domain/repositories/product.repository.js");
let UpdateProductUseCase = class UpdateProductUseCase {
    products;
    unitOfWork;
    outbox;
    context;
    constructor(products, unitOfWork, outbox, context) {
        this.products = products;
        this.unitOfWork = unitOfWork;
        this.outbox = outbox;
        this.context = context;
    }
    async execute(command) {
        const companyId = this.context.requireUser().companyId;
        const product = await this.products.findById(command.id, companyId);
        if (!product)
            throw new product_not_found_exception_js_1.ProductNotFoundException(command.id);
        const { changes } = command;
        if (changes.barcode) {
            const duplicate = await this.products.findByBarcode(changes.barcode, companyId);
            if (duplicate && duplicate.id !== command.id) {
                throw new product_already_exists_exception_js_1.ProductAlreadyExistsException('código de barras', changes.barcode);
            }
        }
        product.update(changes);
        await this.unitOfWork.runInTransaction(async (ctx) => {
            await this.products.save(product, ctx);
            await this.outbox.record(product.pullDomainEvents(), ctx);
        });
        const updated = await this.products.findById(command.id, companyId);
        if (!updated)
            throw new product_not_found_exception_js_1.ProductNotFoundException(command.id);
        return updated;
    }
};
exports.UpdateProductUseCase = UpdateProductUseCase;
exports.UpdateProductUseCase = UpdateProductUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(product_repository_js_1.PRODUCT_REPOSITORY)),
    __param(1, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(2, (0, common_1.Inject)(outbox_port_js_1.OUTBOX_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, authentication_1.AuthenticationContext])
], UpdateProductUseCase);
//# sourceMappingURL=update-product.use-case.js.map