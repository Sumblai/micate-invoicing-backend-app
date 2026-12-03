"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockItemPersistenceMapper = void 0;
const stock_item_entity_js_1 = require("../../../domain/entities/stock-item.entity.js");
const quantity_vo_js_1 = require("../../../domain/value-objects/quantity.vo.js");
class StockItemPersistenceMapper {
    static toDomain(row) {
        return stock_item_entity_js_1.StockItem.rehydrate({
            companyId: row.companyId,
            productId: row.productId,
            quantity: quantity_vo_js_1.Quantity.of(Number(row.quantity)),
            minQuantity: quantity_vo_js_1.Quantity.of(Number(row.minQuantity)),
            updatedAt: row.updatedAt,
        }, row.id);
    }
    static toPersistence(item) {
        const state = item.state;
        return {
            companyId: state.companyId,
            productId: state.productId,
            quantity: state.quantity.value,
            minQuantity: state.minQuantity.value,
            updatedAt: state.updatedAt,
        };
    }
}
exports.StockItemPersistenceMapper = StockItemPersistenceMapper;
//# sourceMappingURL=stock-item.persistence.mapper.js.map