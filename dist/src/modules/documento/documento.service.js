"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentoService = void 0;
const common_1 = require("@nestjs/common");
const documento_repository_1 = require("../../infrastructure/repositories/documento/documento.repository");
const logger_service_1 = require("../../shared/services/logger/logger.service");
const crypto = __importStar(require("crypto"));
let DocumentoService = class DocumentoService {
    repository;
    logger;
    context = 'DocumentoService';
    constructor(repository, logger) {
        this.repository = repository;
        this.logger = logger;
    }
    async create(profissional_id, dto) {
        this.logger.info(`Gerando documento clínico para o atendimento ${dto.atendimento_id}`, this.context);
        const authHash = crypto.createHash('sha256')
            .update(`${dto.atendimento_id}-${profissional_id}-${Date.now()}`)
            .digest('hex')
            .substring(0, 16)
            .toUpperCase();
        const data = {
            ...dto,
            profissional_id,
            autenticacao_hash: authHash,
        };
        const result = await this.repository.create(data);
        if (result.isLeft()) {
            throw new common_1.InternalServerErrorException('Erro ao emitir o documento clínico');
        }
        return this.mapToDto(result.success);
    }
    async findByAtendimento(atendimento_id) {
        const result = await this.repository.findByAtendimento(atendimento_id);
        if (result.isLeft()) {
            throw new common_1.InternalServerErrorException('Erro ao listar documentos');
        }
        return result.success.map(this.mapToDto);
    }
    async findById(id) {
        const result = await this.repository.findById(id);
        if (result.isLeft()) {
            throw new common_1.NotFoundException('Documento não encontrado');
        }
        return this.mapToDto(result.success);
    }
    mapToDto(entity) {
        return {
            id: entity.id,
            atendimento_id: entity.atendimento_id,
            profissional_id: entity.profissional_id,
            tipo: entity.tipo,
            conteudo: entity.conteudo,
            cid_codigo: entity.cid_codigo,
            dias_afastamento: entity.dias_afastamento,
            autenticacao_hash: entity.autenticacao_hash,
            criado_em: entity.criado_em,
            profissional_nome: entity.profissional?.nome_completo,
            profissional_conselho: entity.profissional?.conselho_numero,
            cidadao_nome: entity.atendimento?.cidadao?.nome_completo,
            unidade_nome: entity.atendimento?.ubs?.nome,
        };
    }
};
exports.DocumentoService = DocumentoService;
exports.DocumentoService = DocumentoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [documento_repository_1.DocumentoRepository,
        logger_service_1.LoggerService])
], DocumentoService);
//# sourceMappingURL=documento.service.js.map