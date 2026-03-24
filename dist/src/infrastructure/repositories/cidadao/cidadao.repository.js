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
exports.CidadaoRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma/prisma.service");
const logger_service_1 = require("../../../shared/services/logger/logger.service");
const either_1 = require("../../../shared/types/either");
let CidadaoRepository = class CidadaoRepository {
    prisma;
    logger;
    context = 'CidadaoRepository';
    constructor(prisma, logger) {
        this.prisma = prisma;
        this.logger = logger;
    }
    async create(data) {
        try {
            this.logger.info(`Criando cidadão no banco: ${data.nome_completo}`, this.context);
            const cidadao = await this.prisma.cidadao.create({
                data,
            });
            return (0, either_1.right)(cidadao);
        }
        catch (err) {
            this.logger.error('Erro ao criar cidadão', err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
    async findByCpf(cpf) {
        try {
            const cidadao = await this.prisma.cidadao.findUnique({
                where: { cpf },
                include: { ubs_referencia: true },
            });
            if (!cidadao)
                return (0, either_1.left)(new Error('Cidadão não encontrado'));
            return (0, either_1.right)(cidadao);
        }
        catch (err) {
            this.logger.error(`Erro ao buscar cidadão por CPF`, err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
    async findByCns(cns) {
        try {
            const cidadao = await this.prisma.cidadao.findUnique({
                where: { cns },
                include: { ubs_referencia: true },
            });
            if (!cidadao)
                return (0, either_1.left)(new Error('Cidadão não encontrado'));
            return (0, either_1.right)(cidadao);
        }
        catch (err) {
            this.logger.error(`Erro ao buscar cidadão por CNS`, err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
    async findById(id) {
        try {
            const cidadao = await this.prisma.cidadao.findUnique({
                where: { id },
                include: { ubs_referencia: true },
            });
            if (!cidadao)
                return (0, either_1.left)(new Error('Cidadão não encontrado'));
            return (0, either_1.right)(cidadao);
        }
        catch (err) {
            this.logger.error(`Erro ao buscar cidadão por ID: ${id}`, err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
    async list(filters) {
        const { search, skip = 0, take = 10 } = filters;
        try {
            const where = search ? {
                OR: [
                    { nome_completo: { contains: search, mode: 'insensitive' } },
                    { cpf: { contains: search } },
                    { cns: { contains: search } },
                ],
            } : {};
            const [cidadaos, total] = await Promise.all([
                this.prisma.cidadao.findMany({
                    where,
                    skip,
                    take,
                    orderBy: { nome_completo: 'asc' },
                    include: { ubs_referencia: true },
                }),
                this.prisma.cidadao.count({ where }),
            ]);
            return (0, either_1.right)({ items: cidadaos, total });
        }
        catch (err) {
            this.logger.error('Erro ao listar cidadãos', err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
    async update(id, data) {
        try {
            const cidadao = await this.prisma.cidadao.update({
                where: { id },
                data,
            });
            return (0, either_1.right)(cidadao);
        }
        catch (err) {
            this.logger.error(`Erro ao atualizar cidadão ID: ${id}`, err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
};
exports.CidadaoRepository = CidadaoRepository;
exports.CidadaoRepository = CidadaoRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        logger_service_1.LoggerService])
], CidadaoRepository);
//# sourceMappingURL=cidadao.repository.js.map