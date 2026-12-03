import { Establishment } from '../../../domain/entities/establishment.entity.js';
export interface EstablishmentRow {
    id: string;
    companyId: string;
    code: string;
    name: string;
    address: string;
    active: boolean;
    createdAt: Date;
}
export declare class EstablishmentPersistenceMapper {
    static toDomain(row: EstablishmentRow): Establishment;
    static toPersistence(establishment: Establishment): Omit<EstablishmentRow, 'id' | 'createdAt'>;
}
