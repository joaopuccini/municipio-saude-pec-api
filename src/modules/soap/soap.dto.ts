import { IsArray, IsBoolean, IsInt, IsNotEmpty, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class DiagnosticoDto {
    @IsNotEmpty({ message: 'Código CID é obrigatório' })
    @IsString()
    cid_codigo: string;

    @IsOptional()
    @IsString()
    cid_nome?: string;

    @IsOptional()
    @IsBoolean()
    e_principal?: boolean;
}

export class PrescricaoDto {
    @IsNotEmpty({ message: 'Medicamento é obrigatório' })
    @IsString()
    medicamento_nome: string;

    @IsNotEmpty({ message: 'Posologia é obrigatória' })
    @IsString()
    posologia: string;

    @IsOptional()
    @IsString()
    quantidade?: string;

    @IsOptional()
    @IsBoolean()
    uso_continuo?: boolean;
}

export class ExameDto {
    @IsNotEmpty({ message: 'Exame é obrigatório' })
    @IsString()
    exame_nome: string;

    @IsOptional()
    @IsString()
    justificativa?: string;

    @IsOptional()
    @IsBoolean()
    urgente?: boolean;
}

export class CreateSoapDto {
    @IsNotEmpty({ message: 'Atendimento é obrigatório' })
    @IsInt()
    atendimento_id: number;

    @IsOptional()
    @IsString()
    subjetivo?: string;

    @IsOptional()
    @IsString()
    objetivo_notas?: string;

    @IsOptional()
    @IsString()
    avaliacao_notas?: string;

    @IsOptional()
    @IsString()
    plano_notas?: string;

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => DiagnosticoDto)
    diagnosticos?: DiagnosticoDto[];

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => PrescricaoDto)
    prescricoes?: PrescricaoDto[];

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => ExameDto)
    exames?: ExameDto[];
}

// ─── Response DTOs (snake_case) ───────────────────────────────

export class SoapResponseDto {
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

export class DiagnosticoResponseDto {
    id: number;
    cid_codigo: string;
    cid_nome: string | null;
    e_principal: boolean;
}

export class PrescricaoResponseDto {
    id: number;
    medicamento_nome: string;
    posologia: string;
    quantidade: string | null;
    uso_continuo: boolean;
}

export class ExameResponseDto {
    id: number;
    exame_nome: string;
    justificativa: string | null;
    urgente: boolean;
}
