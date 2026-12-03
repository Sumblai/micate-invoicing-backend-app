"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductResponseMapper = void 0;
class ProductResponseMapper {
    static toResponse(product) {
        const state = product.state;
        return {
            id: product.id,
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
            createdAt: state.createdAt,
            updatedAt: state.updatedAt,
        };
    }
    static toResponseList(products) {
        return products.map((product) => this.toResponse(product));
    }
}
exports.ProductResponseMapper = ProductResponseMapper;
//# sourceMappingURL=product-response.mapper.js.map