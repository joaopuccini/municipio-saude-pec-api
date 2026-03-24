import { AtendimentoRepository } from '../../infrastructure/repositories/atendimento/atendimento.repository';
import { TriagemRepository } from '../../infrastructure/repositories/triagem/triagem.repository';
import { LoggerService } from '../../shared/services/logger/logger.service';
import { AtendimentoResponseDto, CreateAtendimentoDto, TriagemDto } from './atendimento.dto';
export declare class AtendimentoService {
    private readonly atendimentoRepo;
    private readonly triagemRepo;
    private readonly logger;
    private readonly context;
    constructor(atendimentoRepo: AtendimentoRepository, triagemRepo: TriagemRepository, logger: LoggerService);
    create(dto: CreateAtendimentoDto): Promise<AtendimentoResponseDto>;
    listWaitlist(ubs_id: number): Promise<AtendimentoResponseDto[]>;
    findById(id: number): Promise<AtendimentoResponseDto>;
    saveTriagem(profissional_id: number, dto: TriagemDto): Promise<AtendimentoResponseDto>;
    private mapToDto;
}
