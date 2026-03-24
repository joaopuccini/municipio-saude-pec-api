import { SoapRepository } from '../../infrastructure/repositories/soap/soap.repository';
import { AtendimentoRepository } from '../../infrastructure/repositories/atendimento/atendimento.repository';
import { LoggerService } from '../../shared/services/logger/logger.service';
import { CreateSoapDto, SoapResponseDto } from './soap.dto';
export declare class SoapService {
    private readonly soapRepo;
    private readonly atendimentoRepo;
    private readonly logger;
    private readonly context;
    constructor(soapRepo: SoapRepository, atendimentoRepo: AtendimentoRepository, logger: LoggerService);
    create(profissional_id: number, dto: CreateSoapDto): Promise<SoapResponseDto>;
    findByAtendimento(atendimento_id: number): Promise<SoapResponseDto>;
    private mapToDto;
}
