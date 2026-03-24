import { CidadaoService } from './cidadao.service';
import { CidadaoResponseDto, CreateCidadaoDto, UpdateCidadaoDto } from './cidadao.dto';
export declare class CidadaoController {
    private readonly service;
    constructor(service: CidadaoService);
    create(dto: CreateCidadaoDto): Promise<CidadaoResponseDto>;
    list(search?: string, page?: string, limit?: string): Promise<{
        items: CidadaoResponseDto[];
        total: number;
        page: number;
    }>;
    findById(id: number): Promise<CidadaoResponseDto>;
    findByCpfOrCns(query: string): Promise<CidadaoResponseDto>;
    update(id: number, dto: UpdateCidadaoDto): Promise<CidadaoResponseDto>;
}
