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
exports.LoggerService = void 0;
const common_1 = require("@nestjs/common");
const request_context_service_1 = require("../request-context.service");
let LoggerService = class LoggerService {
    requestContextService;
    constructor(requestContextService) {
        this.requestContextService = requestContextService;
    }
    getRequestId() {
        return this.requestContextService.getRequestId() || 'SYSTEM';
    }
    getTimestamp() {
        return new Date().toISOString();
    }
    formatMessage(message, context) {
        const timestamp = this.getTimestamp();
        const requestId = this.getRequestId();
        const ctx = context ? ` [${context}]` : '';
        const msg = typeof message === 'object' ? JSON.stringify(message) : message;
        return `[LOG] ${timestamp} [${requestId}]${ctx} ${msg}`;
    }
    log(message, context) {
        console.log(this.formatMessage(message, context));
    }
    error(message, trace, context) {
        console.error(this.formatMessage(message, context));
        if (trace)
            console.error(trace);
    }
    warn(message, context) {
        console.warn(this.formatMessage(message, context));
    }
    debug(message, context) {
        console.debug(this.formatMessage(message, context));
    }
    verbose(message, context) {
        console.log(this.formatMessage(message, context));
    }
    info(message, context) {
        this.log(message, context);
    }
};
exports.LoggerService = LoggerService;
exports.LoggerService = LoggerService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [request_context_service_1.RequestContextService])
], LoggerService);
//# sourceMappingURL=logger.service.js.map