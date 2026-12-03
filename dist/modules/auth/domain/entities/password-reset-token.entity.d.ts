export interface PasswordResetTokenProps {
    userId: string;
    tokenHash: string;
    expiresAt: Date;
    usedAt: Date | null;
}
export declare const RESET_TOKEN_TTL_MS: number;
export declare class PasswordResetToken {
    private props;
    private readonly _id;
    private constructor();
    static create(input: {
        id: string;
        userId: string;
        now: Date;
        ttlMs?: number;
    }): {
        token: PasswordResetToken;
        rawToken: string;
    };
    static rehydrate(props: PasswordResetTokenProps, id: string): PasswordResetToken;
    static hashRaw(rawToken: string): string;
    isValid(now: Date): boolean;
    markUsed(now: Date): void;
    get id(): string;
    get userId(): string;
    get tokenHash(): string;
    get state(): Readonly<PasswordResetTokenProps>;
}
