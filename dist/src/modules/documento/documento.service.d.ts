import { DocumentoRepository } from '../../infrastructure/repositories/documento/documento.repository';
import { LoggerService } from '../../shared/services/logger/logger.service';
import { CreateDocumentoDto, DocumentoResponseDto } from './documento.dto';
export declare class DocumentoService {
    private readonly repository;
    private readonly logger;
    private readonly context;
    constructor(repository: DocumentoRepository, logger: LoggerService);
    create(profissional_id: number, dto: CreateDocumentoDto): Promise<DocumentoResponseDto>;
    findByAtendimento(atendimento_id: number): Promise<DocumentoResponseDto[]>;
    findById(id: number): Promise<DocumentoResponseDto>;
    private mapToDto;
}
