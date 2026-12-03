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
exports.CreateProductUseCase = void 0;
const authentication_1 = require("@nestjs/authentication");
const common_1 = require("@nestjs/common");
const id_generator_port_js_1 = require("../../../../../core/application/ports/id-generator.port.js");
const outbox_port_js_1 = require("../../../../../core/application/ports/outbox.port.js");
const unit_of_work_port_js_1 = require("../../../../../core/application/ports/unit-of-work.port.js");
const product_entity_js_1 = require("../../../domain/entities/product.entity.js");
const product_already_exists_exception_js_1 = require("../../../domain/exceptions/product-already-exists.exception.js");
const product_not_found_exception_js_1 = require("../../../domain/exceptions/product-not-found.exception.js");
const product_repository_js_1 = require("../../../domain/repositories/product.repository.js");
let CreateProductUseCase = class CreateProductUseCase {
    products;
    unitOfWork;
    outbox;
    ids;
    context;
    constructor(products, unitOfWork, outbox, ids, context) {
        this.products = products;
        this.unitOfWork = unitOfWork;
        this.outbox = outbox;
        this.ids = ids;
        this.context = context;
    }
    async execute(input) {
        const companyId = this.context.requireUser().companyId;
        const code = input.code.trim();
        if (await this.products.findByCode(code, companyId)) {
            throw new product_already_exists_exception_js_1.ProductAlreadyExistsException('código', code);
        }
        if (input.barcode && (await this.products.findByBarcode(input.barcode, companyId))) {
            throw new product_already_exists_exception_js_1.ProductAlreadyExistsException('código de barras', input.barcode);
        }
        const product = product_entity_js_1.Product.create({ id: this.ids.generate(), companyId, ...input });
        await this.unitOfWork.runInTransaction(async (ctx) => {
            await this.products.save(product, ctx);
            await this.outbox.record(product.pullDomainEvents(), ctx);
        });
        const created = await this.products.findById(product.id, companyId);
        if (!created)
            throw new product_not_found_exception_js_1.ProductNotFoundException(product.id);
        return created;
    }
};
exports.CreateProductUseCase = CreateProductUseCase;
exports.CreateProductUseCase = CreateProductUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(product_repository_js_1.PRODUCT_REPOSITORY)),
    __param(1, (0, common_1.Inject)(unit_of_work_port_js_1.UNIT_OF_WORK_PORT)),
    __param(2, (0, common_1.Inject)(outbox_port_js_1.OUTBOX_PORT)),
    __param(3, (0, common_1.Inject)(id_generator_port_js_1.ID_GENERATOR_PORT)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, authentication_1.AuthenticationContext])
], CreateProductUseCase);
//# sourceMappingURL=create-product.use-case.js.map