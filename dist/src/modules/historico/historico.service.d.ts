import { HistoricoRepository } from '../../infrastructure/repositories/historico/historico.repository';
import { LoggerService } from '../../shared/services/logger/logger.service';
import { HistoricoClinicoResponseDto } from './historico.dto';
export declare class HistoricoService {
    private readonly repository;
    private readonly logger;
    private readonly context;
    constructor(repository: HistoricoRepository, logger: LoggerService);
    getCidadaoHistory(cidadao_id: number): Promise<HistoricoClinicoResponseDto>;
}
