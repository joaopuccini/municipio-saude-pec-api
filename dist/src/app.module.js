"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const config_1 = require("@nestjs/config");
const shared_module_1 = require("./shared/shared.module");
const infrastructure_module_1 = require("./infrastructure/infrastructure.module");
const auth_module_1 = require("./auth/auth.module");
const cidadao_module_1 = require("./modules/cidadao/cidadao.module");
const atendimento_module_1 = require("./modules/atendimento/atendimento.module");
const soap_module_1 = require("./modules/soap/soap.module");
const historico_module_1 = require("./modules/historico/historico.module");
const documento_module_1 = require("./modules/documento/documento.module");
const logging_interceptor_1 = require("./common/interceptors/logging.interceptor");
const global_exception_filter_1 = require("./common/filters/global-exception.filter");
const jwt_auth_guard_1 = require("./auth/guards/jwt-auth.guard");
const permissions_guard_1 = require("./auth/guards/permissions.guard");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            shared_module_1.SharedModule,
            infrastructure_module_1.InfrastructureModule,
            auth_module_1.AuthModule,
            cidadao_module_1.CidadaoModule,
            atendimento_module_1.AtendimentoModule,
            soap_module_1.SoapModule,
            historico_module_1.HistoricoModule,
            documento_module_1.DocumentoModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [
            app_service_1.AppService,
            {
                provide: core_1.APP_INTERCEPTOR,
                useClass: logging_interceptor_1.LoggingInterceptor,
            },
            {
                provide: core_1.APP_FILTER,
                useClass: global_exception_filter_1.GlobalExceptionFilter,
            },
            {
                provide: core_1.APP_GUARD,
                useClass: jwt_auth_guard_1.JwtAuthGuard,
            },
            {
                provide: core_1.APP_GUARD,
                useClass: permissions_guard_1.PermissionsGuard,
            },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map