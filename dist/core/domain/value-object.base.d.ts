export declare abstract class ValueObject<TProps extends object> {
    protected readonly props: TProps;
    protected constructor(props: TProps);
    equals(other?: ValueObject<TProps>): boolean;
}
