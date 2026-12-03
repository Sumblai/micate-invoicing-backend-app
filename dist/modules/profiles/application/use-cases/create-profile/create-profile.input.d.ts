export interface CreateProfileInput {
    readonly name: string;
    readonly description?: string;
    readonly permissions: string[];
}
