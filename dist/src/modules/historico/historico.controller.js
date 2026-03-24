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
exports.HistoricoController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const historico_service_1 = require("./historico.service");
const permissions_decorator_1 = require("../../auth/decorators/permissions.decorator");
const jwt_auth_guard_1 = require("../../auth/guards/jwt-auth.guard");
const permissions_guard_1 = require("../../auth/guards/permissions.guard");
const swagger_1 = require("@nestjs/swagger");
let HistoricoController = class HistoricoController {
    service;
    constructor(service) {
        this.service = service;
    }
    async getCidadaoHistory(cidadao_id) {
        return this.service.getCidadaoHistory(cidadao_id);
    }
};
exports.HistoricoController = HistoricoController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Recupera a linha do tempo clínica consolidada do cidadão' }),
    (0, permissions_decorator_1.RequirePermissions)('prontuario.visualizar'),
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: require("./historico.dto").HistoricoClinicoResponseDto }),
    __param(0, (0, common_1.Param)('cidadao_id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], HistoricoController.prototype, "getCidadaoHistory", null);
exports.HistoricoController = HistoricoController = __decorate([
    (0, swagger_1.ApiTags)('historico/timeline'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('cidadaos/:cidadao_id/historico'),
    __metadata("design:paramtypes", [historico_service_1.HistoricoService])
], HistoricoController);
//# sourceMappingURL=historico.controller.js.map