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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SoapController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const soap_service_1 = require("./soap.service");
const soap_dto_1 = require("./soap.dto");
const permissions_decorator_1 = require("../../auth/decorators/permissions.decorator");
const current_user_decorator_1 = require("../../auth/decorators/current-user.decorator");
const jwt_auth_guard_1 = require("../../auth/guards/jwt-auth.guard");
const permissions_guard_1 = require("../../auth/guards/permissions.guard");
const swagger_1 = require("@nestjs/swagger");
let SoapController = class SoapController {
    service;
    constructor(service) {
        this.service = service;
    }
    async create(atendimento_id, user, dto) {
        dto.atendimento_id = atendimento_id;
        return this.service.create(user.sub, dto);
    }
    async findByAtendimento(atendimento_id) {
        return this.service.findByAtendimento(atendimento_id);
    }
};
exports.SoapController = SoapController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Registra a evolução SOAP e finaliza a consulta (Médico)' }),
    (0, permissions_decorator_1.RequirePermissions)('prontuario.cadastrar'),
    (0, common_1.Post)(),
    openapi.ApiResponse({ status: 201, type: require("./soap.dto").SoapResponseDto }),
    __param(0, (0, common_1.Param)('atendimento_id', common_1.ParseIntPipe)),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object, soap_dto_1.CreateSoapDto]),
    __metadata("design:returntype", Promise)
], SoapController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Recupera o registro SOAP de um atendimento específico' }),
    (0, permissions_decorator_1.RequirePermissions)('prontuario.visualizar'),
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: require("./soap.dto").SoapResponseDto }),
    __param(0, (0, common_1.Param)('atendimento_id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], SoapController.prototype, "findByAtendimento", null);
exports.SoapController = SoapController = __decorate([
    (0, swagger_1.ApiTags)('prontuario (SOAP)'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('atendimentos/:atendimento_id/soap'),
    __metadata("design:paramtypes", [soap_service_1.SoapService])
], SoapController);
//# sourceMappingURL=soap.controller.js.map