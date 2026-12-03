import { ValueObject } from '../../../../core/domain/value-object.base.js';
export declare class Quantity extends ValueObject<{
    value: number;
}> {
    private constructor();
    static of(raw: number): Quantity;
    static positive(raw: number): Quantity;
    get value(): number;
}
