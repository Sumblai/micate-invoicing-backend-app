import type { MovementType } from '../../domain/enums/movement-type.enum.js';
export interface MovementFilter {
    readonly productId?: string;
    readonly type?: MovementType;
    readonly fromDate?: Date;
    readonly toDate?: Date;
}
