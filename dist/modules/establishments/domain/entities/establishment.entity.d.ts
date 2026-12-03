import { AggregateRoot } from '../../../../core/domain/aggregate-root.base.js';
import { EstablishmentCode } from '../value-objects/establishment-code.vo.js';
export interface EstablishmentProps {
    companyId: string;
    code: EstablishmentCode;
    name: string;
    address: string;
    active: boolean;
    createdAt: Date;
}
export declare class Establishment extends AggregateRoot {
    private props;
    private readonly _id;
    private constructor();
    static create(input: {
        id: string;
        companyId: string;
        code: string;
        name: string;
        address: string;
    }): Establishment;
    static rehydrate(props: EstablishmentProps, id: string): Establishment;
    update(input: {
        name?: string;
        address?: string;
    }): void;
    activate(): void;
    deactivate(): void;
    get id(): string;
    get state(): Readonly<EstablishmentProps>;
}
