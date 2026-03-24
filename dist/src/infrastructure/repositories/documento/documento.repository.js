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
exports.DocumentoRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma/prisma.service");
const logger_service_1 = require("../../../shared/services/logger/logger.service");
const either_1 = require("../../../shared/types/either");
let DocumentoRepository = class DocumentoRepository {
    prisma;
    logger;
    context = 'DocumentoRepository';
    constructor(prisma, logger) {
        this.prisma = prisma;
        this.logger = logger;
    }
    async create(data) {
        try {
            this.logger.info(`Persistindo documento Clínico tipo ${data.tipo} para atendimento: ${data.atendimento_id}`, this.context);
            const documento = await this.prisma.documentoClinico.create({
                data,
                include: {
                    atendimento: {
                        include: {
                            cidadao: { select: { nome_completo: true } },
                            ubs: { select: { nome: true } },
                        },
                    },
                    profissional: { select: { nome_completo: true, conselho_numero: true } },
                },
            });
            return (0, either_1.right)(documento);
        }
        catch (err) {
            this.logger.error('Erro ao registrar documento clínico', err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
    async findById(id) {
        try {
            const documento = await this.prisma.documentoClinico.findUnique({
                where: { id },
                include: {
                    atendimento: {
                        include: {
                            cidadao: { select: { nome_completo: true } },
                            ubs: { select: { nome: true } },
                        },
                    },
                    profissional: { select: { nome_completo: true, conselho_numero: true } },
                },
            });
            if (!documento)
                return (0, either_1.left)(new Error('Documento não encontrado'));
            return (0, either_1.right)(documento);
        }
        catch (err) {
            this.logger.error(`Erro ao buscar documento ID: ${id}`, err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
    async findByAtendimento(atendimento_id) {
        try {
            const documentos = await this.prisma.documentoClinico.findMany({
                where: { atendimento_id },
                orderBy: { criado_em: 'desc' },
            });
            return (0, either_1.right)(documentos);
        }
        catch (err) {
            this.logger.error(`Erro ao listar documentos do atendimento ID: ${atendimento_id}`, err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
};
exports.DocumentoRepository = DocumentoRepository;
exports.DocumentoRepository = DocumentoRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        logger_service_1.LoggerService])
], DocumentoRepository);
//# sourceMappingURL=documento.repository.js.map