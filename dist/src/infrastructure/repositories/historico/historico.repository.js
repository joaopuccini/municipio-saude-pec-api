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
exports.HistoricoRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma/prisma.service");
const logger_service_1 = require("../../../shared/services/logger/logger.service");
const either_1 = require("../../../shared/types/either");
let HistoricoRepository = class HistoricoRepository {
    prisma;
    logger;
    context = 'HistoricoRepository';
    constructor(prisma, logger) {
        this.prisma = prisma;
        this.logger = logger;
    }
    async findTimelineByCidadaoId(cidadao_id) {
        try {
            this.logger.info(`Buscando linha do tempo clínica para o cidadão: ${cidadao_id}`, this.context);
            const cidadao = await this.prisma.cidadao.findUnique({
                where: { id: cidadao_id },
                select: { id: true, nome_completo: true },
            });
            if (!cidadao)
                return (0, either_1.left)(new Error('Cidadão não encontrado'));
            const atendimentos = await this.prisma.atendimento.findMany({
                where: { cidadao_id },
                include: {
                    ubs: { select: { nome: true } },
                    profissional: { select: { nome_completo: true, conselho_numero: true } },
                    triagem: true,
                    soap: {
                        include: {
                            diagnosticos: true,
                            prescricoes: true,
                            exames: true,
                        },
                    },
                },
                orderBy: { criado_em: 'desc' },
            });
            return (0, either_1.right)({
                cidadao,
                atendimentos,
                total: atendimentos.length
            });
        }
        catch (err) {
            this.logger.error('Erro ao buscar histórico clínico', err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
};
exports.HistoricoRepository = HistoricoRepository;
exports.HistoricoRepository = HistoricoRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        logger_service_1.LoggerService])
], HistoricoRepository);
//# sourceMappingURL=historico.repository.js.map