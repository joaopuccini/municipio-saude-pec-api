import { AtendimentoService } from './atendimento.service';
import { AtendimentoResponseDto, CreateAtendimentoDto, TriagemDto } from './atendimento.dto';
import type { JwtPayload } from '../../auth/types/jwt-payload.type';
export declare class AtendimentoController {
    private readonly service;
    constructor(service: AtendimentoService);
    create(dto: CreateAtendimentoDto): Promise<AtendimentoResponseDto>;
    getWaitlist(ubs_id: number): Promise<AtendimentoResponseDto[]>;
    saveTriagem(user: JwtPayload, dto: TriagemDto): Promise<AtendimentoResponseDto>;
    findById(id: number): Promise<AtendimentoResponseDto>;
}
