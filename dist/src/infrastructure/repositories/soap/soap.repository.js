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
exports.SoapRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma/prisma.service");
const logger_service_1 = require("../../../shared/services/logger/logger.service");
const either_1 = require("../../../shared/types/either");
let SoapRepository = class SoapRepository {
    prisma;
    logger;
    context = 'SoapRepository';
    constructor(prisma, logger) {
        this.prisma = prisma;
        this.logger = logger;
    }
    async create(data) {
        const { atendimento_id, profissional_id, subjetivo, objetivo_notas, avaliacao_notas, plano_notas, diagnosticos, prescricoes, exames } = data;
        try {
            this.logger.info(`Salvando SOAP para atendimento: ${atendimento_id}`, this.context);
            const result = await this.prisma.$transaction(async (tx) => {
                const soap = await tx.consultaSoap.create({
                    data: {
                        atendimento_id,
                        profissional_id,
                        subjetivo,
                        objetivo_notas,
                        avaliacao_notas,
                        plano_notas,
                    },
                });
                if (diagnosticos?.length) {
                    await tx.diagnostico.createMany({
                        data: diagnosticos.map((d) => ({ ...d, soap_id: soap.id })),
                    });
                }
                if (prescricoes?.length) {
                    await tx.prescricao.createMany({
                        data: prescricoes.map((p) => ({ ...p, soap_id: soap.id })),
                    });
                }
                if (exames?.length) {
                    await tx.solicitacaoExame.createMany({
                        data: exames.map((e) => ({ ...e, soap_id: soap.id })),
                    });
                }
                return await tx.consultaSoap.findUnique({
                    where: { id: soap.id },
                    include: {
                        diagnosticos: true,
                        prescricoes: true,
                        exames: true,
                    },
                });
            });
            return (0, either_1.right)(result);
        }
        catch (err) {
            this.logger.error('Erro ao salvar registro SOAP', err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
    async findByAtendimento(atendimento_id) {
        try {
            const soap = await this.prisma.consultaSoap.findUnique({
                where: { atendimento_id },
                include: {
                    diagnosticos: true,
                    prescricoes: true,
                    exames: true,
                },
            });
            if (!soap)
                return (0, either_1.left)(new Error('Registro SOAP não encontrado'));
            return (0, either_1.right)(soap);
        }
        catch (err) {
            this.logger.error(`Erro ao buscar SOAP por atendimento ID: ${atendimento_id}`, err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
};
exports.SoapRepository = SoapRepository;
exports.SoapRepository = SoapRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        logger_service_1.LoggerService])
], SoapRepository);
//# sourceMappingURL=soap.repository.js.map