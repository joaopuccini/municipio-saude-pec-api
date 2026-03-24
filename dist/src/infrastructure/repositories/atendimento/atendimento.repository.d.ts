import { PrismaService } from '../../db/prisma/prisma.service';
import { LoggerService } from '../../../shared/services/logger/logger.service';
import { Either } from '../../../shared/types/either';
import { StatusAtendimento } from '@prisma/client/wasm';
export declare class AtendimentoRepository {
    private readonly prisma;
    private readonly logger;
    private readonly context;
    constructor(prisma: PrismaService, logger: LoggerService);
    create(data: any): Promise<Either<Error, any>>;
    findById(id: number): Promise<Either<Error, any>>;
    listWaitlist(filters: {
        ubs_id: number;
        status?: StatusAtendimento[];
    }): Promise<Either<Error, any[]>>;
    updateStatus(id: number, status: StatusAtendimento, profissional_id?: number): Promise<Either<Error, any>>;
}
