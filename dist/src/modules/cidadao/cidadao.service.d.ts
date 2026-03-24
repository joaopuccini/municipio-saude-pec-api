import { CidadaoRepository } from '../../infrastructure/repositories/cidadao/cidadao.repository';
import { LoggerService } from '../../shared/services/logger/logger.service';
import { CidadaoResponseDto, CreateCidadaoDto, UpdateCidadaoDto } from './cidadao.dto';
export declare class CidadaoService {
    private readonly repository;
    private readonly logger;
    private readonly context;
    constructor(repository: CidadaoRepository, logger: LoggerService);
    create(dto: CreateCidadaoDto): Promise<CidadaoResponseDto>;
    findById(id: number): Promise<CidadaoResponseDto>;
    findByCpfOrCns(search: string): Promise<CidadaoResponseDto>;
    list(search?: string, page?: number, limit?: number): Promise<{
        items: CidadaoResponseDto[];
        total: number;
        page: number;
    }>;
    update(id: number, dto: UpdateCidadaoDto): Promise<CidadaoResponseDto>;
    private mapToDto;
}
