export declare abstract class Entity<TId> {
    private readonly _id;
    protected constructor(_id: TId);
    get id(): TId;
    equals(other?: Entity<TId>): boolean;
}
