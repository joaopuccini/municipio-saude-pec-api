import { Injectable } from '@nestjs/common';
import { AsyncLocalStorage } from 'async_hooks';

export interface RequestStore {
    requestId: string;
    userId?: number;
}

@Injectable()
export class RequestContextService {
    private readonly asyncLocalStorage = new AsyncLocalStorage<RequestStore>();

    run<T>(store: RequestStore, fn: () => T): T {
        return this.asyncLocalStorage.run(store, fn);
    }

    getRequestId(): string | undefined {
        const store = this.asyncLocalStorage.getStore();
        return store?.requestId;
    }

    getUserId(): number | undefined {
        const store = this.asyncLocalStorage.getStore();
        return store?.userId;
    }
}
