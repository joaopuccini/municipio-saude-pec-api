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
exports.HistoricoService = void 0;
const common_1 = require("@nestjs/common");
const historico_repository_1 = require("../../infrastructure/repositories/historico/historico.repository");
const logger_service_1 = require("../../shared/services/logger/logger.service");
let HistoricoService = class HistoricoService {
    repository;
    logger;
    context = 'HistoricoService';
    constructor(repository, logger) {
        this.repository = repository;
        this.logger = logger;
    }
    async getCidadaoHistory(cidadao_id) {
        this.logger.info(`Gerando linha do tempo clínica do cidadão ID: ${cidadao_id}`, this.context);
        const result = await this.repository.findTimelineByCidadaoId(cidadao_id);
        if (result.isLeft()) {
            if (result.error.message === 'Cidadão não encontrado') {
                throw new common_1.NotFoundException('Cidadão não encontrado');
            }
            throw new common_1.InternalServerErrorException('Erro ao buscar linha do tempo clínica');
        }
        const { cidadao, atendimentos, total } = result.success;
        const timeline = atendimentos.map((atend) => {
            const event = {
                id: atend.id,
                data: atend.criado_em,
                status: atend.status,
                tipo_atendimento: atend.tipo,
                unidade_nome: atend.ubs.nome,
                profissional_nome: atend.profissional ? atend.profissional.nome_completo : null,
                profissional_conselho: atend.profissional ? atend.profissional.conselho_numero : null,
                queixa_principal: atend.queixa_principal,
                triagem_resumo: atend.triagem ? {
                    peso: atend.triagem.peso ? Number(atend.triagem.peso) : null,
                    altura: atend.triagem.altura ? Number(atend.triagem.altura) : null,
                    imc: atend.triagem.imc ? Number(atend.triagem.imc) : null,
                    temperatura: atend.triagem.temperatura ? Number(atend.triagem.temperatura) : null,
                    classificacao: atend.triagem.classificacao_risco,
                    alergias: atend.triagem.alergias,
                } : null,
                soap_resumo: atend.soap ? {
                    subjetivo: atend.soap.subjetivo,
                    plano_notas: atend.soap.plano_notas,
                    diagnosticos: atend.soap.diagnosticos.map((d) => `${d.cid_codigo}${d.cid_nome ? ` - ${d.cid_nome}` : ''}`),
                    medicamentos: atend.soap.prescricoes.map((p) => `${p.medicamento_nome} (${p.posologia}${p.quantidade ? `, Qtd: ${p.quantidade}` : ''})`),
                    exames: atend.soap.exames.map((e) => `${e.exame_nome}${e.urgente ? ' [URGENTE]' : ''}`),
                } : null,
            };
            return event;
        });
        return {
            cidadao_id: cidadao.id,
            nome_completo: cidadao.nome_completo,
            total_atendimentos: total,
            timeline,
        };
    }
};
exports.HistoricoService = HistoricoService;
exports.HistoricoService = HistoricoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [historico_repository_1.HistoricoRepository,
        logger_service_1.LoggerService])
], HistoricoService);
//# sourceMappingURL=historico.service.js.map