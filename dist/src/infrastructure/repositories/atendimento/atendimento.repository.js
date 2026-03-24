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
exports.AtendimentoRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma/prisma.service");
const logger_service_1 = require("../../../shared/services/logger/logger.service");
const either_1 = require("../../../shared/types/either");
let AtendimentoRepository = class AtendimentoRepository {
    prisma;
    logger;
    context = 'AtendimentoRepository';
    constructor(prisma, logger) {
        this.prisma = prisma;
        this.logger = logger;
    }
    async create(data) {
        try {
            this.logger.info(`Criando atendimento para cidadão: ${data.cidadao_id}`, this.context);
            const atendimento = await this.prisma.atendimento.create({
                data,
            });
            return (0, either_1.right)(atendimento);
        }
        catch (err) {
            this.logger.error('Erro ao criar atendimento', err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
    async findById(id) {
        try {
            const atendimento = await this.prisma.atendimento.findUnique({
                where: { id },
                include: {
                    cidadao: true,
                    triagem: true,
                },
            });
            if (!atendimento)
                return (0, either_1.left)(new Error('Atendimento não encontrado'));
            return (0, either_1.right)(atendimento);
        }
        catch (err) {
            this.logger.error(`Erro ao buscar atendimento ID: ${id}`, err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
    async listWaitlist(filters) {
        const { ubs_id, status = ['AGUARDANDO_TRIAGEM', 'NA_TRIAGEM', 'AGUARDANDO_ATENDIMENTO'] } = filters;
        try {
            const waitlist = await this.prisma.atendimento.findMany({
                where: {
                    ubs_id,
                    status: { in: status },
                },
                include: {
                    cidadao: {
                        select: { id: true, nome_completo: true, cpf: true, cns: true, data_nascimento: true },
                    },
                },
                orderBy: [
                    { prioridade: 'desc' },
                    { criado_em: 'asc' },
                ],
            });
            return (0, either_1.right)(waitlist);
        }
        catch (err) {
            this.logger.error('Erro ao listar fila de atendimento', err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
    async updateStatus(id, status, profissional_id) {
        try {
            const atendimento = await this.prisma.atendimento.update({
                where: { id },
                data: {
                    status,
                    profissional_id,
                },
            });
            return (0, either_1.right)(atendimento);
        }
        catch (err) {
            this.logger.error(`Erro ao atualizar status atendimento ID: ${id}`, err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
};
exports.AtendimentoRepository = AtendimentoRepository;
exports.AtendimentoRepository = AtendimentoRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        logger_service_1.LoggerService])
], AtendimentoRepository);
//# sourceMappingURL=atendimento.repository.js.map