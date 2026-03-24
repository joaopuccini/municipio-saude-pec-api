export declare enum StatusAtendimentoEnum {
    AGUARDANDO_TRIAGEM = "AGUARDANDO_TRIAGEM",
    NA_TRIAGEM = "NA_TRIAGEM",
    AGUARDANDO_ATENDIMENTO = "AGUARDANDO_ATENDIMENTO",
    EM_ATENDIMENTO = "EM_ATENDIMENTO",
    FINALIZADO = "FINALIZADO",
    CANCELADO = "CANCELADO"
}
export declare class CreateAtendimentoDto {
    cidadao_id: number;
    ubs_id: number;
    tipo?: string;
    prioridade?: number;
    queixa_principal?: string;
}
export declare class TriagemDto {
    atendimento_id: number;
    peso?: number;
    altura?: number;
    temperatura?: number;
    frequencia_cardiaca?: number;
    frequencia_respiratoria?: number;
    pressao_arterial_sistolica?: number;
    pressao_arterial_diastolica?: number;
    saturacao_o2?: number;
    glicemia_capilar?: number;
    alergias?: string;
    classificacao_risco?: string;
    observacoes?: string;
}
export declare class AtendimentoResponseDto {
    id: number;
    cidadao_id: number;
    ubs_id: number;
    status: string;
    tipo: string;
    prioridade: number;
    queixa_principal: string | null;
    criado_em: Date;
    cidadao?: any;
    triagem?: TriagemResponseDto;
}
export declare class TriagemResponseDto {
    id: number;
    atendimento_id: number;
    profissional_id: number;
    peso: number | null;
    altura: number | null;
    imc: number | null;
    temperatura: number | null;
    frequencia_cardiaca: number | null;
    frequencia_respiratoria: number | null;
    pressao_arterial_sistolica: number | null;
    pressao_arterial_diastolica: number | null;
    saturacao_o2: number | null;
    glicemia_capilar: number | null;
    alergias: string | null;
    classificacao_risco: string | null;
    observacoes: string | null;
    criado_em: Date;
}
