import { LoggerService as NestLoggerService } from '@nestjs/common';
import { RequestContextService } from '../request-context.service';
export declare class LoggerService implements NestLoggerService {
    private readonly requestContextService;
    constructor(requestContextService: RequestContextService);
    private getRequestId;
    private getTimestamp;
    private formatMessage;
    log(message: any, context?: string): void;
    error(message: any, trace?: string, context?: string): void;
    warn(message: any, context?: string): void;
    debug(message: any, context?: string): void;
    verbose(message: any, context?: string): void;
    info(message: any, context?: string): void;
}
