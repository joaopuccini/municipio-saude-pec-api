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
exports.UsuariosRepository = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../db/prisma/prisma.service");
const logger_service_1 = require("../../../shared/services/logger/logger.service");
const either_1 = require("../../../shared/types/either");
let UsuariosRepository = class UsuariosRepository {
    prisma;
    logger;
    context = 'UsuariosRepository';
    constructor(prisma, logger) {
        this.prisma = prisma;
        this.logger = logger;
    }
    async findByEmail(email) {
        try {
            const usuario = await this.prisma.usuario.findUnique({
                where: { email },
                include: {
                    perfil: {
                        include: {
                            permissoes: {
                                include: { permissao: true },
                            },
                        },
                    },
                    ubs: true,
                },
            });
            if (!usuario)
                return (0, either_1.left)(new Error('Usuário não encontrado'));
            return (0, either_1.right)(usuario);
        }
        catch (err) {
            this.logger.error(`Erro ao buscar usuário por email: ${email}`, err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
    async findByCpf(cpf) {
        try {
            const usuario = await this.prisma.usuario.findUnique({
                where: { cpf },
                include: {
                    perfil: {
                        include: {
                            permissoes: {
                                include: { permissao: true },
                            },
                        },
                    },
                    ubs: true,
                },
            });
            if (!usuario)
                return (0, either_1.left)(new Error('Usuário não encontrado'));
            return (0, either_1.right)(usuario);
        }
        catch (err) {
            this.logger.error(`Erro ao buscar usuário por CPF`, err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
    async findById(id) {
        try {
            const usuario = await this.prisma.usuario.findUnique({
                where: { id },
                include: {
                    perfil: {
                        include: {
                            permissoes: {
                                include: { permissao: true },
                            },
                        },
                    },
                    ubs: true,
                },
            });
            if (!usuario)
                return (0, either_1.left)(new Error('Usuário não encontrado'));
            return (0, either_1.right)(usuario);
        }
        catch (err) {
            this.logger.error(`Erro ao buscar usuário por ID: ${id}`, err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
    async saveRefreshToken(usuario_id, token_hash, expira_em) {
        try {
            const token = await this.prisma.refreshToken.create({
                data: { usuario_id, token_hash, expira_em },
            });
            return (0, either_1.right)(token);
        }
        catch (err) {
            this.logger.error('Erro ao salvar refresh token', err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
    async findRefreshToken(token_hash) {
        try {
            const token = await this.prisma.refreshToken.findUnique({
                where: { token_hash },
                include: { usuario: true },
            });
            if (!token)
                return (0, either_1.left)(new Error('Token não encontrado'));
            return (0, either_1.right)(token);
        }
        catch (err) {
            this.logger.error('Erro ao buscar refresh token', err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
    async revokeRefreshToken(token_hash) {
        try {
            await this.prisma.refreshToken.update({
                where: { token_hash },
                data: { revogado: true },
            });
            return (0, either_1.right)(undefined);
        }
        catch (err) {
            this.logger.error('Erro ao revogar refresh token', err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
    async revokeAllUserRefreshTokens(usuario_id) {
        try {
            await this.prisma.refreshToken.updateMany({
                where: { usuario_id, revogado: false },
                data: { revogado: true },
            });
            return (0, either_1.right)(undefined);
        }
        catch (err) {
            this.logger.error(`Erro ao revogar todos tokens do usuário ${usuario_id}`, err.stack, this.context);
            return (0, either_1.left)(err);
        }
    }
};
exports.UsuariosRepository = UsuariosRepository;
exports.UsuariosRepository = UsuariosRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        logger_service_1.LoggerService])
], UsuariosRepository);
//# sourceMappingURL=usuarios.repository.js.map