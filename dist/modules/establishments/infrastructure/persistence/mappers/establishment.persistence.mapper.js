"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EstablishmentPersistenceMapper = void 0;
const establishment_entity_js_1 = require("../../../domain/entities/establishment.entity.js");
const establishment_code_vo_js_1 = require("../../../domain/value-objects/establishment-code.vo.js");
class EstablishmentPersistenceMapper {
    static toDomain(row) {
        return establishment_entity_js_1.Establishment.rehydrate({
            companyId: row.companyId,
            code: establishment_code_vo_js_1.EstablishmentCode.create(row.code),
            name: row.name,
            address: row.address,
            active: row.active,
            createdAt: row.createdAt,
        }, row.id);
    }
    static toPersistence(establishment) {
        const state = establishment.state;
        return {
            companyId: state.companyId,
            code: state.code.value,
            name: state.name,
            address: state.address,
            active: state.active,
        };
    }
}
exports.EstablishmentPersistenceMapper = EstablishmentPersistenceMapper;
//# sourceMappingURL=establishment.persistence.mapper.js.map