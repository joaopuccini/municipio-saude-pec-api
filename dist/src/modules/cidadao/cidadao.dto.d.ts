export declare enum SexoEnum {
    M = "M",
    F = "F",
    O = "O"
}
export declare class CreateCidadaoDto {
    nome_completo: string;
    nome_social?: string;
    cpf?: string;
    cns?: string;
    data_nascimento: string;
    sexo: string;
    raca_cor?: string;
    nome_mae?: string;
    nome_pai?: string;
    telefone?: string;
    email?: string;
    endereco_logradouro?: string;
    endereco_numero?: string;
    endereco_complemento?: string;
    endereco_bairro?: string;
    endereco_cep?: string;
    endereco_cidade?: string;
    endereco_uf?: string;
    observacoes?: string;
    ubs_referencia_id?: number;
}
export declare class UpdateCidadaoDto extends CreateCidadaoDto {
}
export declare class CidadaoResponseDto {
    id: number;
    nome_completo: string;
    nome_social: string | null;
    cpf: string | null;
    cns: string | null;
    data_nascimento: Date;
    sexo: string;
    raca_cor: string | null;
    nome_mae: string | null;
    nome_pai: string | null;
    telefone: string | null;
    email: string | null;
    endereco_completo?: string;
    endereco_logradouro: string | null;
    endereco_numero: string | null;
    endereco_complemento: string | null;
    endereco_bairro: string | null;
    endereco_cep: string | null;
    endereco_cidade: string | null;
    endereco_uf: string | null;
    observacoes: string | null;
    ubs_referencia_id: number | null;
    criado_em: Date;
    atualizado_em: Date;
}
