import { PrismaService } from '../../db/prisma/prisma.service';
import { LoggerService } from '../../../shared/services/logger/logger.service';
import { Either } from '../../../shared/types/either';
export declare class UsuariosRepository {
    private readonly prisma;
    private readonly logger;
    private readonly context;
    constructor(prisma: PrismaService, logger: LoggerService);
    findByEmail(email: string): Promise<Either<Error, any>>;
    findByCpf(cpf: string): Promise<Either<Error, any>>;
    findById(id: number): Promise<Either<Error, any>>;
    saveRefreshToken(usuario_id: number, token_hash: string, expira_em: Date): Promise<Either<Error, any>>;
    findRefreshToken(token_hash: string): Promise<Either<Error, any>>;
    revokeRefreshToken(token_hash: string): Promise<Either<Error, void>>;
    revokeAllUserRefreshTokens(usuario_id: number): Promise<Either<Error, void>>;
}
