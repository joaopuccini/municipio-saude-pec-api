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
exports.TriagemRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma/prisma.service");
const logger_service_1 = require("../../../shared/services/logger/logger.service");
const either_1 = require("../../../shared/types/either");
let TriagemRepository = class TriagemRepository {
    prisma;
    logger;
    context = 'TriagemRepository';
    constructor(prisma, logger) {
        this.prisma = prisma;
        this.logger = logger;
    }
    async create(data) {
        try {
            this.logger.info(`Salvando sinais vitais para atendimento: ${data.atendimento_id}`, this.context);
            const triagem = await this.prisma.triagem.create({
                data,
            });
            return (0, either_1.right)(triagem);
        }
        catch (err) {
            this.logger.error('Erro ao registrar triagem', err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
    async findByAtendimento(atendimento_id) {
        try {
            const triagem = await this.prisma.triagem.findUnique({
                where: { atendimento_id },
            });
            if (!triagem)
                return (0, either_1.left)(new Error('Triagem não encontrada'));
            return (0, either_1.right)(triagem);
        }
        catch (err) {
            this.logger.error(`Erro ao buscar triagem por atendimento ID: ${atendimento_id}`, err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
};
exports.TriagemRepository = TriagemRepository;
exports.TriagemRepository = TriagemRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        logger_service_1.LoggerService])
], TriagemRepository);
//# sourceMappingURL=triagem.repository.js.map