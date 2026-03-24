import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma/prisma.service';
import { LoggerService } from '../../../shared/services/logger/logger.service';
import { Either, left, right } from '../../../shared/types/either';

import { Prisma } from '@prisma/client';

@Injectable()
export class SoapRepository {
    private readonly context = 'SoapRepository';

    constructor(
        private readonly prisma: PrismaService,
        private readonly logger: LoggerService,
    ) { }

    async create(data: any): Promise<Either<Error, any>> {
        const { atendimento_id, profissional_id, subjetivo, objetivo_notas, avaliacao_notas, plano_notas, diagnosticos, prescricoes, exames } = data;

        try {
            this.logger.info(`Salvando SOAP para atendimento: ${atendimento_id}`, this.context);

            const result = await this.prisma.$transaction(async (tx: Prisma.TransactionClient) => {
                // 1. Criar o registro SOAP central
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

                // 2. Criar Diagnósticos (se houver)
                if (diagnosticos?.length) {
                    await tx.diagnostico.createMany({
                        data: diagnosticos.map((d: any) => ({ ...d, soap_id: soap.id })),
                    });
                }

                // 3. Criar Prescrições (se houver)
                if (prescricoes?.length) {
                    await tx.prescricao.createMany({
                        data: prescricoes.map((p: any) => ({ ...p, soap_id: soap.id })),
                    });
                }

                // 4. Criar Solicitações de Exames (se houver)
                if (exames?.length) {
                    await tx.solicitacaoExame.createMany({
                        data: exames.map((e: any) => ({ ...e, soap_id: soap.id })),
                    });
                }

                // Retornar o SOAP com os dados incluídos
                return await tx.consultaSoap.findUnique({
                    where: { id: soap.id },
                    include: {
                        diagnosticos: true,
                        prescricoes: true,
                        exames: true,
                    },
                });
            });

            return right(result);
        } catch (err: any) {
            this.logger.error('Erro ao salvar registro SOAP', err.stack, this.context);
            return left(err);
        }
    }

    async findByAtendimento(atendimento_id: number): Promise<Either<Error, any>> {
        try {
            const soap = await this.prisma.consultaSoap.findUnique({
                where: { atendimento_id },
                include: {
                    diagnosticos: true,
                    prescricoes: true,
                    exames: true,
                },
            });
            if (!soap) return left(new Error('Registro SOAP não encontrado'));
            return right(soap);
        } catch (err: any) {
            this.logger.error(`Erro ao buscar SOAP por atendimento ID: ${atendimento_id}`, err.stack, this.context);
            return left(err);
        }
    }
}
