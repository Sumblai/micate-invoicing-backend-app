import { ValueObject } from '../../../../core/domain/value-object.base.js';
export declare class DocumentNo extends ValueObject<{
    value: string;
}> {
    private constructor();
    static create(documentType: string, seriesCode: string, sequence: number): DocumentNo;
    static fromString(raw: string): DocumentNo;
    get value(): string;
}
