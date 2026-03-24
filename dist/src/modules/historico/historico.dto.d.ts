export declare class TimelineEventResponseDto {
    id: number;
    data: Date;
    status: string;
    tipo_atendimento: string;
    unidade_nome: string;
    profissional_nome: string | null;
    profissional_conselho?: string | null;
    queixa_principal: string | null;
    triagem_resumo?: any;
    soap_resumo?: {
        diagnosticos: string[];
        medicamentos: string[];
        exames: string[];
        subjetivo: string | null;
        plano_notas: string | null;
    } | null;
}
export declare class HistoricoClinicoResponseDto {
    cidadao_id: number;
    nome_completo: string;
    total_atendimentos: number;
    timeline: TimelineEventResponseDto[];
}
