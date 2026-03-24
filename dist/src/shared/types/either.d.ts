export type Either<E, S> = Left<E, S> | Right<E, S>;
export declare class Left<E, S> {
    private readonly _error;
    constructor(error: E);
    get error(): E;
    isLeft(): this is Left<E, S>;
    isRight(): this is Right<E, S>;
    belongsToAnyOf(errorPrototypes: Set<Error>): boolean;
}
export declare class Right<E, S> {
    private readonly _success;
    constructor(success: S);
    get success(): S;
    isLeft(): this is Left<E, S>;
    isRight(): this is Right<E, S>;
}
declare function left<E, S = never>(error: E): Either<E, S>;
declare function right<S, E = never>(success: S): Either<E, S>;
export { left, right };
