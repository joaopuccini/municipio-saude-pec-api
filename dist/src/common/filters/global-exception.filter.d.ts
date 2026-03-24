import { ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import { LoggerService } from '../../shared/services/logger/logger.service';
import { RequestContextService } from '../../shared/services/request-context.service';
export declare class GlobalExceptionFilter implements ExceptionFilter {
    private readonly logger;
    private readonly requestContextService;
    constructor(logger: LoggerService, requestContextService: RequestContextService);
    catch(exception: any, host: ArgumentsHost): void;
}
