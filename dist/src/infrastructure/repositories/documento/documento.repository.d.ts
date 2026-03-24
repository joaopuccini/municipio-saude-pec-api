import { PrismaService } from '../../db/prisma/prisma.service';
import { LoggerService } from '../../../shared/services/logger/logger.service';
import { Either } from '../../../shared/types/either';
export declare class DocumentoRepository {
    private readonly prisma;
    private readonly logger;
    private readonly context;
    constructor(prisma: PrismaService, logger: LoggerService);
    create(data: any): Promise<Either<Error, any>>;
    findById(id: number): Promise<Either<Error, any>>;
    findByAtendimento(atendimento_id: number): Promise<Either<Error, any[]>>;
}
