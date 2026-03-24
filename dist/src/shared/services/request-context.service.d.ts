export interface RequestStore {
    requestId: string;
    userId?: number;
}
export declare class RequestContextService {
    private readonly asyncLocalStorage;
    run<T>(store: RequestStore, fn: () => T): T;
    getRequestId(): string | undefined;
    getUserId(): number | undefined;
}
