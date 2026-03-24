import { IsDateString, IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, Length, Matches } from 'class-validator';

export enum SexoEnum {
    M = 'M',
    F = 'F',
    O = 'O',
}

export class CreateCidadaoDto {
    @IsNotEmpty({ message: 'Nome completo é obrigatório' })
    @IsString()
    nome_completo: string;

    @IsOptional()
    @IsString()
    nome_social?: string;

    @IsOptional()
    @Matches(/^\d{11}$/, { message: 'CPF inválido (deve ter 11 dígitos)' })
    cpf?: string;

    @IsOptional()
    @Matches(/^\d{15}$/, { message: 'CNS inválido (deve ter 15 dígitos)' })
    cns?: string;

    @IsNotEmpty({ message: 'Data de nascimento é obrigatória' })
    @IsDateString({}, { message: 'Data de nascimento inválida' })
    data_nascimento: string;

    @IsNotEmpty({ message: 'Sexo é obrigatório' })
    @IsEnum(SexoEnum, { message: 'Sexo deve ser M, F ou O' })
    sexo: string;

    @IsOptional()
    @IsString()
    raca_cor?: string;

    @IsOptional()
    @IsString()
    nome_mae?: string;

    @IsOptional()
    @IsString()
    nome_pai?: string;

    @IsOptional()
    @IsString()
    telefone?: string;

    @IsOptional()
    @IsEmail({}, { message: 'Email inválido' })
    email?: string;

    @IsOptional()
    @IsString()
    endereco_logradouro?: string;

    @IsOptional()
    @IsString()
    endereco_numero?: string;

    @IsOptional()
    @IsString()
    endereco_complemento?: string;

    @IsOptional()
    @IsString()
    endereco_bairro?: string;

    @IsOptional()
    @IsString()
    endereco_cep?: string;

    @IsOptional()
    @IsString()
    endereco_cidade?: string;

    @IsOptional()
    @IsString()
    endereco_uf?: string;

    @IsOptional()
    @IsString()
    observacoes?: string;

    @IsOptional()
    ubs_referencia_id?: number;
}

export class UpdateCidadaoDto extends CreateCidadaoDto { }

// ─── Response DTO (snake_case) ───────────────────────────────

export class CidadaoResponseDto {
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
    endereco_completo?: string; // Campo calculado opcional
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
