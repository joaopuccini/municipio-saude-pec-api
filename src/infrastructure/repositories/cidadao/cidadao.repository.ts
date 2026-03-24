import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma/prisma.service';
import { LoggerService } from '../../../shared/services/logger/logger.service';
import { Either, left, right } from '../../../shared/types/either';

@Injectable()
export class CidadaoRepository {
    private readonly context = 'CidadaoRepository';

    constructor(
        private readonly prisma: PrismaService,
        private readonly logger: LoggerService,
    ) { }

    async create(data: any): Promise<Either<Error, any>> {
        try {
            this.logger.info(`Criando cidadão no banco: ${data.nome_completo}`, this.context);
            // Map back to camelCase internal model if needed?
            // Wait, Prisma model names for columns were also in snake_case in Step 231?
            // Let's check my prisma schema again. 
            // Yes, I used @map and snake_case for column names. 
            // So I can use snake_case directly with Prisma.

            const cidadao = await this.prisma.cidadao.create({
                data,
            });
            return right(cidadao);
        } catch (err: any) {
            this.logger.error('Erro ao criar cidadão', err.stack, this.context);
            return left(err);
        }
    }

    async findByCpf(cpf: string): Promise<Either<Error, any>> {
        try {
            const cidadao = await this.prisma.cidadao.findUnique({
                where: { cpf },
                include: { ubs_referencia: true },
            });
            if (!cidadao) return left(new Error('Cidadão não encontrado'));
            return right(cidadao);
        } catch (err: any) {
            this.logger.error(`Erro ao buscar cidadão por CPF`, err.stack, this.context);
            return left(err);
        }
    }

    async findByCns(cns: string): Promise<Either<Error, any>> {
        try {
            const cidadao = await this.prisma.cidadao.findUnique({
                where: { cns },
                include: { ubs_referencia: true },
            });
            if (!cidadao) return left(new Error('Cidadão não encontrado'));
            return right(cidadao);
        } catch (err: any) {
            this.logger.error(`Erro ao buscar cidadão por CNS`, err.stack, this.context);
            return left(err);
        }
    }

    async findById(id: number): Promise<Either<Error, any>> {
        try {
            const cidadao = await this.prisma.cidadao.findUnique({
                where: { id },
                include: { ubs_referencia: true },
            });
            if (!cidadao) return left(new Error('Cidadão não encontrado'));
            return right(cidadao);
        } catch (err: any) {
            this.logger.error(`Erro ao buscar cidadão por ID: ${id}`, err.stack, this.context);
            return left(err);
        }
    }

    async list(filters: { search?: string; skip?: number; take?: number }): Promise<Either<Error, { items: any[]; total: number }>> {
        const { search, skip = 0, take = 10 } = filters;
        try {
            const where = search ? {
                OR: [
                    { nome_completo: { contains: search, mode: 'insensitive' as const } },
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
            return right({ items: cidadaos, total });
        } catch (err: any) {
            this.logger.error('Erro ao listar cidadãos', err.stack, this.context);
            return left(err);
        }
    }

    async update(id: number, data: any): Promise<Either<Error, any>> {
        try {
            const cidadao = await this.prisma.cidadao.update({
                where: { id },
                data,
            });
            return right(cidadao);
        } catch (err: any) {
            this.logger.error(`Erro ao atualizar cidadão ID: ${id}`, err.stack, this.context);
            return left(err);
        }
    }
}
