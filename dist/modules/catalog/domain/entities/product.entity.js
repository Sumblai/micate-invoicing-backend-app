"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
const aggregate_root_base_js_1 = require("../../../../core/domain/aggregate-root.base.js");
const product_events_js_1 = require("../events/product.events.js");
const barcode_vo_js_1 = require("../value-objects/barcode.vo.js");
const product_code_vo_js_1 = require("../value-objects/product-code.vo.js");
const product_price_vo_js_1 = require("../value-objects/product-price.vo.js");
class Product extends aggregate_root_base_js_1.AggregateRoot {
    props;
    _id;
    constructor(props, _id) {
        super();
        this.props = props;
        this._id = _id;
    }
    static create(input) {
        const product = new Product({
            companyId: input.companyId,
            code: product_code_vo_js_1.ProductCode.create(input.code),
            name: input.name.trim(),
            description: input.description ?? null,
            barcode: input.barcode ? barcode_vo_js_1.Barcode.create(input.barcode) : null,
            productType: input.productType,
            unitOfMeasure: input.unitOfMeasure,
            categoryId: input.categoryId ?? null,
            purchasePrice: product_price_vo_js_1.ProductPrice.create(input.purchasePrice),
            salePrice: product_price_vo_js_1.ProductPrice.create(input.salePrice),
            active: true,
            createdAt: new Date(),
            updatedAt: new Date(),
        }, input.id);
        product.raise(new product_events_js_1.ProductCreated(input.id, {
            companyId: input.companyId,
            code: input.code.trim(),
            name: input.name.trim(),
            salePrice: input.salePrice,
        }));
        return product;
    }
    static rehydrate(props, id) {
        return new Product(props, id);
    }
    update(input) {
        const changes = {};
        if (input.name !== undefined) {
            this.props.name = input.name.trim();
            changes['name'] = this.props.name;
        }
        if (input.description !== undefined) {
            this.props.description = input.description;
            changes['description'] = input.description;
        }
        if (input.barcode !== undefined) {
            this.props.barcode = input.barcode ? barcode_vo_js_1.Barcode.create(input.barcode) : null;
            changes['barcode'] = input.barcode;
        }
        if (input.categoryId !== undefined) {
            this.props.categoryId = input.categoryId;
            changes['categoryId'] = input.categoryId;
        }
        if (input.purchasePrice !== undefined) {
            this.props.purchasePrice = product_price_vo_js_1.ProductPrice.create(input.purchasePrice);
            changes['purchasePrice'] = input.purchasePrice;
        }
        if (input.salePrice !== undefined) {
            this.props.salePrice = product_price_vo_js_1.ProductPrice.create(input.salePrice);
            changes['salePrice'] = input.salePrice;
        }
        if (Object.keys(changes).length === 0)
            return;
        this.props.updatedAt = new Date();
        this.raise(new product_events_js_1.ProductUpdated(this._id, { changes }));
    }
    activate() {
        if (this.props.active)
            return;
        this.props.active = true;
        this.touch();
        this.raise(new product_events_js_1.ProductUpdated(this._id, { changes: { active: true } }));
    }
    deactivate() {
        if (!this.props.active)
            return;
        this.props.active = false;
        this.touch();
        this.raise(new product_events_js_1.ProductUpdated(this._id, { changes: { active: false } }));
    }
    touch() {
        this.props.updatedAt = new Date();
    }
    get id() {
        return this._id;
    }
    get state() {
        return this.props;
    }
}
exports.Product = Product;
//# sourceMappingURL=product.entity.js.map