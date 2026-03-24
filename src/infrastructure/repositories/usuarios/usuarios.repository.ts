import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma/prisma.service';
import { LoggerService } from '../../../shared/services/logger/logger.service';
import { Either, left, right } from '../../../shared/types/either';

@Injectable()
export class UsuariosRepository {
    private readonly context = 'UsuariosRepository';

    constructor(
        private readonly prisma: PrismaService,
        private readonly logger: LoggerService,
    ) { }

    async findByEmail(email: string): Promise<Either<Error, any>> {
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
            if (!usuario) return left(new Error('Usuário não encontrado'));
            return right(usuario);
        } catch (err) {
            this.logger.error(`Erro ao buscar usuário por email: ${email}`, err.stack, this.context);
            return left(err);
        }
    }

    async findByCpf(cpf: string): Promise<Either<Error, any>> {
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
            if (!usuario) return left(new Error('Usuário não encontrado'));
            return right(usuario);
        } catch (err) {
            this.logger.error(`Erro ao buscar usuário por CPF`, err.stack, this.context);
            return left(err);
        }
    }

    async findById(id: number): Promise<Either<Error, any>> {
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
            if (!usuario) return left(new Error('Usuário não encontrado'));
            return right(usuario);
        } catch (err) {
            this.logger.error(`Erro ao buscar usuário por ID: ${id}`, err.stack, this.context);
            return left(err);
        }
    }

    async saveRefreshToken(
        usuario_id: number,
        token_hash: string,
        expira_em: Date,
    ): Promise<Either<Error, any>> {
        try {
            const token = await this.prisma.refreshToken.create({
                data: { usuario_id, token_hash, expira_em },
            });
            return right(token);
        } catch (err) {
            this.logger.error('Erro ao salvar refresh token', err.stack, this.context);
            return left(err);
        }
    }

    async findRefreshToken(token_hash: string): Promise<Either<Error, any>> {
        try {
            const token = await this.prisma.refreshToken.findUnique({
                where: { token_hash },
                include: { usuario: true },
            });
            if (!token) return left(new Error('Token não encontrado'));
            return right(token);
        } catch (err) {
            this.logger.error('Erro ao buscar refresh token', err.stack, this.context);
            return left(err);
        }
    }

    async revokeRefreshToken(token_hash: string): Promise<Either<Error, void>> {
        try {
            await this.prisma.refreshToken.update({
                where: { token_hash },
                data: { revogado: true },
            });
            return right(undefined);
        } catch (err) {
            this.logger.error('Erro ao revogar refresh token', err.stack, this.context);
            return left(err);
        }
    }

    async revokeAllUserRefreshTokens(usuario_id: number): Promise<Either<Error, void>> {
        try {
            await this.prisma.refreshToken.updateMany({
                where: { usuario_id, revogado: false },
                data: { revogado: true },
            });
            return right(undefined);
        } catch (err) {
            this.logger.error(`Erro ao revogar todos tokens do usuário ${usuario_id}`, err.stack, this.context);
            return left(err);
        }
    }
}
