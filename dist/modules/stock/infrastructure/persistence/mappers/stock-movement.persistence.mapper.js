"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockMovementPersistenceMapper = void 0;
const stock_movement_entity_js_1 = require("../../../domain/entities/stock-movement.entity.js");
const quantity_vo_js_1 = require("../../../domain/value-objects/quantity.vo.js");
class StockMovementPersistenceMapper {
    static toDomain(row) {
        return stock_movement_entity_js_1.StockMovement.rehydrate({
            companyId: row.companyId,
            productId: row.productId,
            type: row.type,
            quantity: quantity_vo_js_1.Quantity.of(Number(row.quantity)),
            reason: row.reason,
            referenceId: row.referenceId,
            userId: row.userId,
            createdAt: row.createdAt,
        }, row.id);
    }
}
exports.StockMovementPersistenceMapper = StockMovementPersistenceMapper;
//# sourceMappingURL=stock-movement.persistence.mapper.js.map