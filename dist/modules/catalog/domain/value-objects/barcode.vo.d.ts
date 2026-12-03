import { ValueObject } from '../../../../core/domain/value-object.base.js';
export declare class Barcode extends ValueObject<{
    value: string;
}> {
    private constructor();
    static create(raw: string): Barcode;
    get value(): string;
}
