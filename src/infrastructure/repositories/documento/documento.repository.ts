import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma/prisma.service';
import { LoggerService } from '../../../shared/services/logger/logger.service';
import { Either, left, right } from '../../../shared/types/either';

@Injectable()
export class DocumentoRepository {
    private readonly context = 'DocumentoRepository';

    constructor(
        private readonly prisma: PrismaService,
        private readonly logger: LoggerService,
    ) { }

    async create(data: any): Promise<Either<Error, any>> {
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
            return right(documento);
        } catch (err: any) {
            this.logger.error('Erro ao registrar documento clínico', err.stack, this.context);
            return left(err);
        }
    }

    async findById(id: number): Promise<Either<Error, any>> {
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
            if (!documento) return left(new Error('Documento não encontrado'));
            return right(documento);
        } catch (err: any) {
            this.logger.error(`Erro ao buscar documento ID: ${id}`, err.stack, this.context);
            return left(err);
        }
    }

    async findByAtendimento(atendimento_id: number): Promise<Either<Error, any[]>> {
        try {
            const documentos = await this.prisma.documentoClinico.findMany({
                where: { atendimento_id },
                orderBy: { criado_em: 'desc' },
            });
            return right(documentos);
        } catch (err: any) {
            this.logger.error(`Erro ao listar documentos do atendimento ID: ${atendimento_id}`, err.stack, this.context);
            return left(err);
        }
    }
}
