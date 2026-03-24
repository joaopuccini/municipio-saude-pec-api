import { HistoricoService } from './historico.service';
import { HistoricoClinicoResponseDto } from './historico.dto';
export declare class HistoricoController {
    private readonly service;
    constructor(service: HistoricoService);
    getCidadaoHistory(cidadao_id: number): Promise<HistoricoClinicoResponseDto>;
}
