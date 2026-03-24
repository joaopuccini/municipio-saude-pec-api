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
exports.SoapService = void 0;
const common_1 = require("@nestjs/common");
const soap_repository_1 = require("../../infrastructure/repositories/soap/soap.repository");
const atendimento_repository_1 = require("../../infrastructure/repositories/atendimento/atendimento.repository");
const logger_service_1 = require("../../shared/services/logger/logger.service");
let SoapService = class SoapService {
    soapRepo;
    atendimentoRepo;
    logger;
    context = 'SoapService';
    constructor(soapRepo, atendimentoRepo, logger) {
        this.soapRepo = soapRepo;
        this.atendimentoRepo = atendimentoRepo;
        this.logger = logger;
    }
    async create(profissional_id, dto) {
        this.logger.info(`Finalizando atendimento ${dto.atendimento_id} com SOAP e Diagnóstico`, this.context);
        const atendimentoRes = await this.atendimentoRepo.findById(dto.atendimento_id);
        if (atendimentoRes.isLeft()) {
            throw new common_1.NotFoundException('Atendimento não encontrado');
        }
        const atendimento = atendimentoRes.success;
        if (atendimento.status === 'FINALIZADO' || atendimento.status === 'CANCELADO') {
            throw new common_1.ConflictException('Atendimento já foi finalizado ou cancelado');
        }
        const result = await this.soapRepo.create({
            ...dto,
            profissional_id,
        });
        if (result.isLeft()) {
            throw new common_1.InternalServerErrorException('Erro ao salvar os registros clínicos');
        }
        await this.atendimentoRepo.updateStatus(dto.atendimento_id, 'FINALIZADO', profissional_id);
        return this.mapToDto(result.success);
    }
    async findByAtendimento(atendimento_id) {
        const result = await this.soapRepo.findByAtendimento(atendimento_id);
        if (result.isLeft()) {
            throw new common_1.NotFoundException('Registro SOAP não encontrado');
        }
        return this.mapToDto(result.success);
    }
    mapToDto(entity) {
        return {
            id: entity.id,
            atendimento_id: entity.atendimento_id,
            profissional_id: entity.profissional_id,
            subjetivo: entity.subjetivo,
            objetivo_notas: entity.objetivo_notas,
            avaliacao_notas: entity.avaliacao_notas,
            plano_notas: entity.plano_notas,
            diagnosticos: entity.diagnosticos || [],
            prescricoes: entity.prescricoes || [],
            exames: entity.exames || [],
            criado_em: entity.criado_em,
            atualizado_em: entity.atualizado_em,
        };
    }
};
exports.SoapService = SoapService;
exports.SoapService = SoapService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [soap_repository_1.SoapRepository,
        atendimento_repository_1.AtendimentoRepository,
        logger_service_1.LoggerService])
], SoapService);
//# sourceMappingURL=soap.service.js.map