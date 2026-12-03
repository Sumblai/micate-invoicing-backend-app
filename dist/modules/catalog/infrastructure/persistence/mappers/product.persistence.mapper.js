"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductPersistenceMapper = void 0;
const product_entity_js_1 = require("../../../domain/entities/product.entity.js");
const barcode_vo_js_1 = require("../../../domain/value-objects/barcode.vo.js");
const product_code_vo_js_1 = require("../../../domain/value-objects/product-code.vo.js");
const product_price_vo_js_1 = require("../../../domain/value-objects/product-price.vo.js");
class ProductPersistenceMapper {
    static toDomain(row) {
        return product_entity_js_1.Product.rehydrate({
            companyId: row.companyId,
            code: product_code_vo_js_1.ProductCode.create(row.code),
            name: row.name,
            description: row.description,
            barcode: row.barcode ? barcode_vo_js_1.Barcode.create(row.barcode) : null,
            productType: row.productType,
            unitOfMeasure: row.unitOfMeasure,
            categoryId: row.categoryId,
            purchasePrice: product_price_vo_js_1.ProductPrice.create(Number(row.purchasePrice)),
            salePrice: product_price_vo_js_1.ProductPrice.create(Number(row.salePrice)),
            active: row.active,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
        }, row.id);
    }
    static toPersistence(product) {
        const state = product.state;
        return {
            companyId: state.companyId,
            code: state.code.value,
            name: state.name,
            description: state.description,
            barcode: state.barcode?.value ?? null,
            productType: state.productType,
            unitOfMeasure: state.unitOfMeasure,
            categoryId: state.categoryId,
            purchasePrice: state.purchasePrice.value,
            salePrice: state.salePrice.value,
            active: state.active,
            updatedAt: state.updatedAt,
        };
    }
}
exports.ProductPersistenceMapper = ProductPersistenceMapper;
//# sourceMappingURL=product.persistence.mapper.js.map