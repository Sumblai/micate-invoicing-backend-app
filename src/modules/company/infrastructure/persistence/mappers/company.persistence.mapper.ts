import { Company, VatRegime } from '../../../domain/entities/company.entity.js';
import { CompanyVatNumber } from '../../../domain/value-objects/company-vat-number.vo.js';

export interface CompanyRow {
  id: string;
  name: string;
  vatNumber: string;
  vatRegime: string;
  address: string;
  phone: string | null;
  email: string | null;
  createdAt: Date;
  updatedAt: Date;
}

/** Mapper — linha da BD ↔ entidade de domínio. */
export class CompanyPersistenceMapper {
  static toDomain(row: CompanyRow): Company {
    return Company.rehydrate(
      {
        name: row.name,
        vatNumber: CompanyVatNumber.create(row.vatNumber),
        vatRegime: row.vatRegime as VatRegime,
        address: row.address,
        phone: row.phone,
        email: row.email,
        createdAt: row.createdAt,
        updatedAt: row.updatedAt,
      },
      row.id,
    );
  }

  static toPersistence(company: Company): Omit<CompanyRow, 'id' | 'createdAt'> {
    const state = company.state;
    return {
      name: state.name,
      vatNumber: state.vatNumber.value,
      vatRegime: state.vatRegime,
      address: state.address,
      phone: state.phone,
      email: state.email,
      updatedAt: state.updatedAt,
    };
  }
}
