export declare enum TipoDocumentoClinicoEnum {
    ATESTADO = "ATESTADO",
    DECLARACAO_COMPARECIMENTO = "DECLARACAO_COMPARECIMENTO",
    RELATORIO_MEDICO = "RELATORIO_MEDICO",
    RECEITA_CONTROLE_ESPECIAL = "RECEITA_CONTROLE_ESPECIAL"
}
export declare class CreateDocumentoDto {
    atendimento_id: number;
    tipo: TipoDocumentoClinicoEnum;
    conteudo: string;
    cid_codigo?: string;
    dias_afastamento?: number;
}
export declare class DocumentoResponseDto {
    id: number;
    atendimento_id: number;
    profissional_id: number;
    tipo: string;
    conteudo: string;
    cid_codigo: string | null;
    dias_afastamento: number | null;
    autenticacao_hash: string | null;
    criado_em: Date;
    profissional_nome?: string;
    profissional_conselho?: string;
    cidadao_nome?: string;
    unidade_nome?: string;
}
