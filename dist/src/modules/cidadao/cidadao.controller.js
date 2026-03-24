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
exports.CidadaoController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const cidadao_service_1 = require("./cidadao.service");
const cidadao_dto_1 = require("./cidadao.dto");
const permissions_decorator_1 = require("../../auth/decorators/permissions.decorator");
const jwt_auth_guard_1 = require("../../auth/guards/jwt-auth.guard");
const permissions_guard_1 = require("../../auth/guards/permissions.guard");
const swagger_1 = require("@nestjs/swagger");
let CidadaoController = class CidadaoController {
    service;
    constructor(service) {
        this.service = service;
    }
    async create(dto) {
        return this.service.create(dto);
    }
    async list(search, page = '1', limit = '10') {
        return this.service.list(search, parseInt(page), parseInt(limit));
    }
    async findById(id) {
        return this.service.findById(id);
    }
    async findByCpfOrCns(query) {
        return this.service.findByCpfOrCns(query);
    }
    async update(id, dto) {
        return this.service.update(id, dto);
    }
};
exports.CidadaoController = CidadaoController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Cadastra um novo cidadão na rede municipal' }),
    (0, permissions_decorator_1.RequirePermissions)('cidadao.cadastrar'),
    (0, common_1.Post)(),
    openapi.ApiResponse({ status: 201, type: require("./cidadao.dto").CidadaoResponseDto }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [cidadao_dto_1.CreateCidadaoDto]),
    __metadata("design:returntype", Promise)
], CidadaoController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Lista cidadãos com filtros de busca e paginação' }),
    (0, permissions_decorator_1.RequirePermissions)('cidadao.visualizar'),
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)('search')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], CidadaoController.prototype, "list", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Busca detalhes de um cidadão pelo ID interno' }),
    (0, permissions_decorator_1.RequirePermissions)('cidadao.visualizar'),
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./cidadao.dto").CidadaoResponseDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CidadaoController.prototype, "findById", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Busca rápida de cidadão por CPF ou CNS' }),
    (0, permissions_decorator_1.RequirePermissions)('cidadao.visualizar'),
    (0, common_1.Get)('search/:query'),
    openapi.ApiResponse({ status: 200, type: require("./cidadao.dto").CidadaoResponseDto }),
    __param(0, (0, common_1.Param)('query')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CidadaoController.prototype, "findByCpfOrCns", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Atualiza dados cadastrais de um cidadão' }),
    (0, permissions_decorator_1.RequirePermissions)('cidadao.editar'),
    (0, common_1.Patch)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./cidadao.dto").CidadaoResponseDto }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, cidadao_dto_1.UpdateCidadaoDto]),
    __metadata("design:returntype", Promise)
], CidadaoController.prototype, "update", null);
exports.CidadaoController = CidadaoController = __decorate([
    (0, swagger_1.ApiTags)('cidadaos'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, permissions_guard_1.PermissionsGuard),
    (0, common_1.Controller)('cidadaos'),
    __metadata("design:paramtypes", [cidadao_service_1.CidadaoService])
], CidadaoController);
//# sourceMappingURL=cidadao.controller.js.map