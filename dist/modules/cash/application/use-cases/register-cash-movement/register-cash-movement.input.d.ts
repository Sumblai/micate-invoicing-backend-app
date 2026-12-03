export interface RegisterCashMovementInput {
    readonly companyId?: string;
    readonly kind: string;
    readonly amount: number;
    readonly description: string;
    readonly userId?: string;
    readonly referenceId?: string;
}
