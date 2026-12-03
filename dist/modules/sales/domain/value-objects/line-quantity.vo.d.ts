import { ValueObject } from '../../../../core/domain/value-object.base.js';
export declare class LineQuantity extends ValueObject<{
    value: number;
}> {
    private constructor();
    static create(raw: number): LineQuantity;
    get value(): number;
}
