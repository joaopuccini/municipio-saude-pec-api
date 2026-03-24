import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { randomUUID } from 'crypto';
import { LoggerService } from '../../shared/services/logger/logger.service';
import { RequestContextService, RequestStore } from '../../shared/services/request-context.service';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
    constructor(
        private readonly logger: LoggerService,
        private readonly requestContextService: RequestContextService,
    ) { }

    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const request = context.switchToHttp().getRequest();
        const requestId = request.headers['x-request-id'] || randomUUID();
        const userId = request.user?.id; // Assuming auth middleware already added user

        const store: RequestStore = { requestId: requestId.toString(), userId };

        return new Observable((observer) => {
            this.requestContextService.run(store, () => {
                this.logger.info(`Requisição: ${request.method} ${request.url}`, 'LoggingInterceptor');

                const subscription = next.handle().subscribe({
                    next: (value) => observer.next(value),
                    error: (err) => observer.error(err),
                    complete: () => observer.complete(),
                });

                return () => subscription.unsubscribe();
            });
        });
    }
}
