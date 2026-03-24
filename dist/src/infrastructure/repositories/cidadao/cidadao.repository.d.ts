import { PrismaService } from '../../db/prisma/prisma.service';
import { LoggerService } from '../../../shared/services/logger/logger.service';
import { Either } from '../../../shared/types/either';
export declare class CidadaoRepository {
    private readonly prisma;
    private readonly logger;
    private readonly context;
    constructor(prisma: PrismaService, logger: LoggerService);
    create(data: any): Promise<Either<Error, any>>;
    findByCpf(cpf: string): Promise<Either<Error, any>>;
    findByCns(cns: string): Promise<Either<Error, any>>;
    findById(id: number): Promise<Either<Error, any>>;
    list(filters: {
        search?: string;
        skip?: number;
        take?: number;
    }): Promise<Either<Error, {
        items: any[];
        total: number;
    }>>;
    update(id: number, data: any): Promise<Either<Error, any>>;
}
