"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FiscalSeriesPersistenceMapper = void 0;
const fiscal_series_entity_js_1 = require("../../../domain/entities/fiscal-series.entity.js");
class FiscalSeriesPersistenceMapper {
    static toDomain(row) {
        const props = {
            companyId: row.companyId,
            establishmentNumber: row.establishmentNumber,
            seriesYear: row.seriesYear,
            documentType: row.documentType,
            code: row.code,
            contingency: row.contingency,
            status: row.status,
            nextNumber: row.nextNumber,
            createdAt: row.createdAt,
        };
        return fiscal_series_entity_js_1.FiscalSeries.rehydrate(props, row.id);
    }
}
exports.FiscalSeriesPersistenceMapper = FiscalSeriesPersistenceMapper;
//# sourceMappingURL=fiscal-series.persistence.mapper.js.map