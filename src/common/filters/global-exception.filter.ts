import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { LoggerService } from '../../shared/services/logger/logger.service';
import { RequestContextService } from '../../shared/services/request-context.service';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
    constructor(
        private readonly logger: LoggerService,
        private readonly requestContextService: RequestContextService,
    ) { }

    catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<any>();

        const status = exception instanceof HttpException
            ? exception.getStatus()
            : HttpStatus.INTERNAL_SERVER_ERROR;

        const requestId = this.requestContextService.getRequestId();
        const timestamp = new Date().toISOString();

        let message = 'Erro interno no servidor';
        let errors: any = null;

        if (exception instanceof HttpException) {
            const resp = exception.getResponse() as any;
            message = typeof resp === 'object' ? resp.message : resp;
            errors = typeof resp === 'object' ? resp.error : null;
        } else {
            // Registrar erro não tratado (500)
            this.logger.error(`[EXCEPTION] ${exception.message}`, exception.stack, 'GlobalExceptionFilter');
        }

        const errorResponse = {
            success: false,
            status_code: status,
            request_id: requestId,
            timestamp: timestamp,
            path: request.url,
            message: message,
            errors: errors,
        };

        response.status(status).json(errorResponse);
    }
}
