"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EstablishmentResponseMapper = void 0;
class EstablishmentResponseMapper {
    static toResponse(establishment) {
        const state = establishment.state;
        return {
            id: establishment.id,
            companyId: state.companyId,
            code: state.code.value,
            name: state.name,
            address: state.address,
            active: state.active,
            createdAt: state.createdAt,
        };
    }
    static toResponseList(establishments) {
        return establishments.map((establishment) => this.toResponse(establishment));
    }
}
exports.EstablishmentResponseMapper = EstablishmentResponseMapper;
//# sourceMappingURL=establishment-response.mapper.js.map