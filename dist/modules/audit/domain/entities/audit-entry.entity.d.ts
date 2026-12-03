export interface AuditEntryProps {
    companyId: string | null;
    userId: string | null;
    action: string;
    resource: string;
    details: Record<string, unknown>;
    createdAt: Date;
}
export declare class AuditEntry {
    private readonly props;
    private readonly _id;
    private constructor();
    static create(input: {
        id: string;
        companyId?: string | null;
        userId: string | null;
        action: string;
        resource: string;
        details?: Record<string, unknown>;
        createdAt?: Date;
    }): AuditEntry;
    static rehydrate(props: AuditEntryProps, id: string): AuditEntry;
    get id(): string;
    get state(): Readonly<AuditEntryProps>;
}
