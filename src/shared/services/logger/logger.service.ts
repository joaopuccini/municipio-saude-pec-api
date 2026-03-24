import { Injectable, LoggerService as NestLoggerService } from '@nestjs/common';
import { RequestContextService } from '../request-context.service';

@Injectable()
export class LoggerService implements NestLoggerService {
    constructor(private readonly requestContextService: RequestContextService) { }

    private getRequestId(): string {
        return this.requestContextService.getRequestId() || 'SYSTEM';
    }

    private getTimestamp(): string {
        return new Date().toISOString();
    }

    private formatMessage(message: any, context?: string): string {
        const timestamp = this.getTimestamp();
        const requestId = this.getRequestId();
        const ctx = context ? ` [${context}]` : '';
        const msg = typeof message === 'object' ? JSON.stringify(message) : message;
        return `[LOG] ${timestamp} [${requestId}]${ctx} ${msg}`;
    }

    log(message: any, context?: string) {
        console.log(this.formatMessage(message, context));
    }

    error(message: any, trace?: string, context?: string) {
        console.error(this.formatMessage(message, context));
        if (trace) console.error(trace);
    }

    warn(message: any, context?: string) {
        console.warn(this.formatMessage(message, context));
    }

    debug(message: any, context?: string) {
        console.debug(this.formatMessage(message, context));
    }

    verbose(message: any, context?: string) {
        console.log(this.formatMessage(message, context));
    }

    info(message: any, context?: string) {
        this.log(message, context);
    }
}
