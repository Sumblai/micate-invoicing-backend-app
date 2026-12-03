import { Establishment } from '../../../domain/entities/establishment.entity.js';
import { EstablishmentCode } from '../../../domain/value-objects/establishment-code.vo.js';

export interface EstablishmentRow {
  id: string;
  companyId: string;
  code: string;
  name: string;
  address: string;
  active: boolean;
  createdAt: Date;
}

/** Mapper — linha da BD ↔ entidade de domínio. */
export class EstablishmentPersistenceMapper {
  static toDomain(row: EstablishmentRow): Establishment {
    return Establishment.rehydrate(
      {
        companyId: row.companyId,
        code: EstablishmentCode.create(row.code),
        name: row.name,
        address: row.address,
        active: row.active,
        createdAt: row.createdAt,
      },
      row.id,
    );
  }

  static toPersistence(
    establishment: Establishment,
  ): Omit<EstablishmentRow, 'id' | 'createdAt'> {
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
