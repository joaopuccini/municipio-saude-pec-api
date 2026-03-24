import { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { LoggerService } from '../../shared/services/logger/logger.service';
import { RequestContextService } from '../../shared/services/request-context.service';
export declare class LoggingInterceptor implements NestInterceptor {
    private readonly logger;
    private readonly requestContextService;
    constructor(logger: LoggerService, requestContextService: RequestContextService);
    intercept(context: ExecutionContext, next: CallHandler): Observable<any>;
}
