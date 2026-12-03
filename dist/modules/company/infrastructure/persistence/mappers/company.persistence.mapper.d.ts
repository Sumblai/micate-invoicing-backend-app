import { Company } from '../../../domain/entities/company.entity.js';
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
export declare class CompanyPersistenceMapper {
    static toDomain(row: CompanyRow): Company;
    static toPersistence(company: Company): Omit<CompanyRow, 'id' | 'createdAt'>;
}
