export declare class DiagnosticoDto {
    cid_codigo: string;
    cid_nome?: string;
    e_principal?: boolean;
}
export declare class PrescricaoDto {
    medicamento_nome: string;
    posologia: string;
    quantidade?: string;
    uso_continuo?: boolean;
}
export declare class ExameDto {
    exame_nome: string;
    justificativa?: string;
    urgente?: boolean;
}
export declare class CreateSoapDto {
    atendimento_id: number;
    subjetivo?: string;
    objetivo_notas?: string;
    avaliacao_notas?: string;
    plano_notas?: string;
    diagnosticos?: DiagnosticoDto[];
    prescricoes?: PrescricaoDto[];
    exames?: ExameDto[];
}
export declare class SoapResponseDto {
    id: number;
    atendimento_id: number;
    profissional_id: number;
    subjetivo: string | null;
    objetivo_notas: string | null;
    avaliacao_notas: string | null;
    plano_notas: string | null;
    diagnosticos: DiagnosticoResponseDto[];
    prescricoes: PrescricaoResponseDto[];
    exames: ExameResponseDto[];
    criado_em: Date;
    atualizado_em: Date;
}
export declare class DiagnosticoResponseDto {
    id: number;
    cid_codigo: string;
    cid_nome: string | null;
    e_principal: boolean;
}
export declare class PrescricaoResponseDto {
    id: number;
    medicamento_nome: string;
    posologia: string;
    quantidade: string | null;
    uso_continuo: boolean;
}
export declare class ExameResponseDto {
    id: number;
    exame_nome: string;
    justificativa: string | null;
    urgente: boolean;
}
