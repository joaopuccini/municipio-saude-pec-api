"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GlobalExceptionFilter = void 0;
const common_1 = require("@nestjs/common");
const logger_service_1 = require("../../shared/services/logger/logger.service");
const request_context_service_1 = require("../../shared/services/request-context.service");
let GlobalExceptionFilter = class GlobalExceptionFilter {
    logger;
    requestContextService;
    constructor(logger, requestContextService) {
        this.logger = logger;
        this.requestContextService = requestContextService;
    }
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        const status = exception instanceof common_1.HttpException
            ? exception.getStatus()
            : common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        const requestId = this.requestContextService.getRequestId();
        const timestamp = new Date().toISOString();
        let message = 'Erro interno no servidor';
        let errors = null;
        if (exception instanceof common_1.HttpException) {
            const resp = exception.getResponse();
            message = typeof resp === 'object' ? resp.message : resp;
            errors = typeof resp === 'object' ? resp.error : null;
        }
        else {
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
};
exports.GlobalExceptionFilter = GlobalExceptionFilter;
exports.GlobalExceptionFilter = GlobalExceptionFilter = __decorate([
    (0, common_1.Catch)(),
    __metadata("design:paramtypes", [logger_service_1.LoggerService,
        request_context_service_1.RequestContextService])
], GlobalExceptionFilter);
//# sourceMappingURL=global-exception.filter.js.map