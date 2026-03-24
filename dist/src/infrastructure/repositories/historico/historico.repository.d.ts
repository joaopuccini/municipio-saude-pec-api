import { PrismaService } from '../../db/prisma/prisma.service';
import { LoggerService } from '../../../shared/services/logger/logger.service';
import { Either } from '../../../shared/types/either';
export declare class HistoricoRepository {
    private readonly prisma;
    private readonly logger;
    private readonly context;
    constructor(prisma: PrismaService, logger: LoggerService);
    findTimelineByCidadaoId(cidadao_id: number): Promise<Either<Error, any>>;
}
