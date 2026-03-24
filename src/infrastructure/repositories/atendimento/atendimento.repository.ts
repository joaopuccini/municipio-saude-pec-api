import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma/prisma.service';
import { LoggerService } from '../../../shared/services/logger/logger.service';
import { Either, left, right } from '../../../shared/types/either';
import { StatusAtendimento } from '@prisma/client/wasm';

@Injectable()
export class AtendimentoRepository {
    private readonly context = 'AtendimentoRepository';

    constructor(
        private readonly prisma: PrismaService,
        private readonly logger: LoggerService,
    ) { }

    async create(data: any): Promise<Either<Error, any>> {
        try {
            this.logger.info(`Criando atendimento para cidadão: ${data.cidadao_id}`, this.context);
            const atendimento = await this.prisma.atendimento.create({
                data,
            });
            return right(atendimento);
        } catch (err: any) {
            this.logger.error('Erro ao criar atendimento', err.stack, this.context);
            return left(err);
        }
    }

    async findById(id: number): Promise<Either<Error, any>> {
        try {
            const atendimento = await this.prisma.atendimento.findUnique({
                where: { id },
                include: {
                    cidadao: true,
                    triagem: true,
                },
            });
            if (!atendimento) return left(new Error('Atendimento não encontrado'));
            return right(atendimento);
        } catch (err: any) {
            this.logger.error(`Erro ao buscar atendimento ID: ${id}`, err.stack, this.context);
            return left(err);
        }
    }

    async listWaitlist(filters: { ubs_id: number; status?: StatusAtendimento[] }): Promise<Either<Error, any[]>> {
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
            return right(waitlist);
        } catch (err: any) {
            this.logger.error('Erro ao listar fila de atendimento', err.stack, this.context);
            return left(err);
        }
    }

    async updateStatus(id: number, status: StatusAtendimento, profissional_id?: number): Promise<Either<Error, any>> {
        try {
            const atendimento = await this.prisma.atendimento.update({
                where: { id },
                data: {
                    status,
                    profissional_id,
                },
            });
            return right(atendimento);
        } catch (err: any) {
            this.logger.error(`Erro ao atualizar status atendimento ID: ${id}`, err.stack, this.context);
            return left(err);
        }
    }
}
