import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export enum TipoDocumentoClinicoEnum {
    ATESTADO = 'ATESTADO',
    DECLARACAO_COMPARECIMENTO = 'DECLARACAO_COMPARECIMENTO',
    RELATORIO_MEDICO = 'RELATORIO_MEDICO',
    RECEITA_CONTROLE_ESPECIAL = 'RECEITA_CONTROLE_ESPECIAL',
}

export class CreateDocumentoDto {
    @IsNotEmpty({ message: 'Atendimento é obrigatório' })
    @IsInt()
    atendimento_id: number;

    @IsNotEmpty({ message: 'Tipo de documento é obrigatório' })
    @IsEnum(TipoDocumentoClinicoEnum)
    tipo: TipoDocumentoClinicoEnum;

    @IsNotEmpty({ message: 'Conteúdo é obrigatório' })
    @IsString()
    conteudo: string;

    @IsOptional()
    @IsString()
    cid_codigo?: string;

    @IsOptional()
    @IsInt()
    @Min(0)
    dias_afastamento?: number;
}

// ─── Response DTOs (snake_case) ───────────────────────────────

export class DocumentoResponseDto {
    id: number;
    atendimento_id: number;
    profissional_id: number;
    tipo: string;
    conteudo: string;
    cid_codigo: string | null;
    dias_afastamento: number | null;
    autenticacao_hash: string | null;
    criado_em: Date;

    // Dados extras para o layout do documento
    profissional_nome?: string;
    profissional_conselho?: string;
    cidadao_nome?: string;
    unidade_nome?: string;
}
