import { IsEnum, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';

export enum StatusAtendimentoEnum {
    AGUARDANDO_TRIAGEM = 'AGUARDANDO_TRIAGEM',
    NA_TRIAGEM = 'NA_TRIAGEM',
    AGUARDANDO_ATENDIMENTO = 'AGUARDANDO_ATENDIMENTO',
    EM_ATENDIMENTO = 'EM_ATENDIMENTO',
    FINALIZADO = 'FINALIZADO',
    CANCELADO = 'CANCELADO',
}

export class CreateAtendimentoDto {
    @IsNotEmpty({ message: 'Cidadão é obrigatório' })
    @IsInt()
    cidadao_id: number;

    @IsNotEmpty({ message: 'UBS é obrigatória' })
    @IsInt()
    ubs_id: number;

    @IsOptional()
    @IsString()
    tipo?: string;

    @IsOptional()
    @IsInt()
    @Min(0) @Max(2)
    prioridade?: number;

    @IsOptional()
    @IsString()
    queixa_principal?: string;
}

export class TriagemDto {
    @IsNotEmpty({ message: 'Atendimento é obrigatório' })
    @IsInt()
    atendimento_id: number;

    @IsOptional()
    @IsNumber({}, { message: 'Peso inválido' })
    peso?: number;

    @IsOptional()
    @IsNumber({}, { message: 'Altura inválida' })
    altura?: number;

    @IsOptional()
    @IsNumber({}, { message: 'Temperatura inválida' })
    temperatura?: number;

    @IsOptional()
    @IsInt()
    frequencia_cardiaca?: number;

    @IsOptional()
    @IsInt()
    frequencia_respiratoria?: number;

    @IsOptional()
    @IsInt()
    pressao_arterial_sistolica?: number;

    @IsOptional()
    @IsInt()
    pressao_arterial_diastolica?: number;

    @IsOptional()
    @IsInt()
    saturacao_o2?: number;

    @IsOptional()
    @IsInt()
    glicemia_capilar?: number;

    @IsOptional()
    @IsString()
    alergias?: string;

    @IsOptional()
    @IsString()
    classificacao_risco?: string; // "VERDE", "AMARELO", "VERMELHO"

    @IsOptional()
    @IsString()
    observacoes?: string;
}

// ─── Response DTOs (snake_case) ───────────────────────────────

export class AtendimentoResponseDto {
    id: number;
    cidadao_id: number;
    ubs_id: number;
    status: string;
    tipo: string;
    prioridade: number;
    queixa_principal: string | null;
    criado_em: Date;
    cidadao?: any; // DTO simplificado do cidadão
    triagem?: TriagemResponseDto;
}

export class TriagemResponseDto {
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
