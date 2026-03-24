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
exports.LoggingInterceptor = void 0;
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
const crypto_1 = require("crypto");
const logger_service_1 = require("../../shared/services/logger/logger.service");
const request_context_service_1 = require("../../shared/services/request-context.service");
let LoggingInterceptor = class LoggingInterceptor {
    logger;
    requestContextService;
    constructor(logger, requestContextService) {
        this.logger = logger;
        this.requestContextService = requestContextService;
    }
    intercept(context, next) {
        const request = context.switchToHttp().getRequest();
        const requestId = request.headers['x-request-id'] || (0, crypto_1.randomUUID)();
        const userId = request.user?.id;
        const store = { requestId: requestId.toString(), userId };
        return new rxjs_1.Observable((observer) => {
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
};
exports.LoggingInterceptor = LoggingInterceptor;
exports.LoggingInterceptor = LoggingInterceptor = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [logger_service_1.LoggerService,
        request_context_service_1.RequestContextService])
], LoggingInterceptor);
//# sourceMappingURL=logging.interceptor.js.map