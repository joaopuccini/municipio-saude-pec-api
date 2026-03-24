import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma/prisma.service';
import { LoggerService } from '../../../shared/services/logger/logger.service';
import { Either, left, right } from '../../../shared/types/either';

@Injectable()
export class HistoricoRepository {
    private readonly context = 'HistoricoRepository';

    constructor(
        private readonly prisma: PrismaService,
        private readonly logger: LoggerService,
    ) { }

    async findTimelineByCidadaoId(cidadao_id: number): Promise<Either<Error, any>> {
        try {
            this.logger.info(`Buscando linha do tempo clínica para o cidadão: ${cidadao_id}`, this.context);

            const cidadao = await this.prisma.cidadao.findUnique({
                where: { id: cidadao_id },
                select: { id: true, nome_completo: true },
            });

            if (!cidadao) return left(new Error('Cidadão não encontrado'));

            const atendimentos = await this.prisma.atendimento.findMany({
                where: { cidadao_id },
                include: {
                    ubs: { select: { nome: true } },
                    profissional: { select: { nome_completo: true, conselho_numero: true } },
                    triagem: true,
                    soap: {
                        include: {
                            diagnosticos: true,
                            prescricoes: true,
                            exames: true,
                        },
                    },
                },
                orderBy: { criado_em: 'desc' },
            });

            return right({
                cidadao,
                atendimentos,
                total: atendimentos.length
            });
        } catch (err: any) {
            this.logger.error('Erro ao buscar histórico clínico', err.stack, this.context);
            return left(err);
        }
    }
}
