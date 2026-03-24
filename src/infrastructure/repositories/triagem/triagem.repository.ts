import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../db/prisma/prisma.service';
import { LoggerService } from '../../../shared/services/logger/logger.service';
import { Either, left, right } from '../../../shared/types/either';

@Injectable()
export class TriagemRepository {
    private readonly context = 'TriagemRepository';

    constructor(
        private readonly prisma: PrismaService,
        private readonly logger: LoggerService,
    ) { }

    async create(data: any): Promise<Either<Error, any>> {
        try {
            this.logger.info(`Salvando sinais vitais para atendimento: ${data.atendimento_id}`, this.context);

            const triagem = await this.prisma.triagem.create({
                data,
            });
            return right(triagem);
        } catch (err: any) {
            this.logger.error('Erro ao registrar triagem', err.stack, this.context);
            return left(err);
        }
    }

    async findByAtendimento(atendimento_id: number): Promise<Either<Error, any>> {
        try {
            const triagem = await this.prisma.triagem.findUnique({
                where: { atendimento_id },
            });
            if (!triagem) return left(new Error('Triagem não encontrada'));
            return right(triagem);
        } catch (err: any) {
            this.logger.error(`Erro ao buscar triagem por atendimento ID: ${atendimento_id}`, err.stack, this.context);
            return left(err);
        }
    }
}
