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
exports.AtendimentoService = void 0;
const common_1 = require("@nestjs/common");
const atendimento_repository_1 = require("../../infrastructure/repositories/atendimento/atendimento.repository");
const triagem_repository_1 = require("../../infrastructure/repositories/triagem/triagem.repository");
const logger_service_1 = require("../../shared/services/logger/logger.service");
let AtendimentoService = class AtendimentoService {
    atendimentoRepo;
    triagemRepo;
    logger;
    context = 'AtendimentoService';
    constructor(atendimentoRepo, triagemRepo, logger) {
        this.atendimentoRepo = atendimentoRepo;
        this.triagemRepo = triagemRepo;
        this.logger = logger;
    }
    async create(dto) {
        this.logger.info(`Abrindo atendimento para cidadão: ${dto.cidadao_id} na UBS ${dto.ubs_id}`, this.context);
        const result = await this.atendimentoRepo.create(dto);
        if (result.isLeft()) {
            throw new common_1.InternalServerErrorException('Erro ao iniciar atendimento');
        }
        return this.mapToDto(result.success);
    }
    async listWaitlist(ubs_id) {
        const result = await this.atendimentoRepo.listWaitlist({ ubs_id });
        if (result.isLeft()) {
            throw new common_1.InternalServerErrorException('Erro ao listar fila de espera');
        }
        return result.success.map((atend) => this.mapToDto(atend));
    }
    async findById(id) {
        const result = await this.atendimentoRepo.findById(id);
        if (result.isLeft()) {
            throw new common_1.NotFoundException('Atendimento não encontrado');
        }
        return this.mapToDto(result.success);
    }
    async saveTriagem(profissional_id, dto) {
        this.logger.info(`Salvando triagem para atendimento: ${dto.atendimento_id}`, this.context);
        const atendimentoRes = await this.atendimentoRepo.findById(dto.atendimento_id);
        if (atendimentoRes.isLeft()) {
            throw new common_1.NotFoundException('Atendimento não encontrado');
        }
        const atendimento = atendimentoRes.success;
        if (atendimento.status === 'FINALIZADO' || atendimento.status === 'CANCELADO') {
            throw new common_1.ConflictException('Não é possível triar um atendimento finalizado ou cancelado');
        }
        let imc;
        if (dto.peso && dto.altura && dto.altura > 0) {
            imc = Number((dto.peso / (dto.altura * dto.altura)).toFixed(2));
        }
        const triagemData = {
            ...dto,
            imc,
            profissional_id,
        };
        const triagemRes = await this.triagemRepo.create(triagemData);
        if (triagemRes.isLeft()) {
            throw new common_1.InternalServerErrorException('Erro ao salvar sinais vitais');
        }
        await this.atendimentoRepo.updateStatus(dto.atendimento_id, 'AGUARDANDO_ATENDIMENTO');
        const updated = await this.atendimentoRepo.findById(dto.atendimento_id);
        return this.mapToDto(updated.isRight() ? updated.success : atendimento);
    }
    mapToDto(entity) {
        return {
            id: entity.id,
            cidadao_id: entity.cidadao_id,
            ubs_id: entity.ubs_id,
            status: entity.status,
            tipo: entity.tipo,
            prioridade: entity.prioridade,
            queixa_principal: entity.queixa_principal,
            criado_em: entity.criado_em,
            cidadao: entity.cidadao,
            triagem: entity.triagem ? {
                ...entity.triagem,
                peso: entity.triagem.peso ? Number(entity.triagem.peso) : null,
                altura: entity.triagem.altura ? Number(entity.triagem.altura) : null,
                imc: entity.triagem.imc ? Number(entity.triagem.imc) : null,
                temperatura: entity.triagem.temperatura ? Number(entity.triagem.temperatura) : null,
            } : undefined,
        };
    }
};
exports.AtendimentoService = AtendimentoService;
exports.AtendimentoService = AtendimentoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [atendimento_repository_1.AtendimentoRepository,
        triagem_repository_1.TriagemRepository,
        logger_service_1.LoggerService])
], AtendimentoService);
//# sourceMappingURL=atendimento.service.js.map