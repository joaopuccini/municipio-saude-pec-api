import { AtendimentoResponseDto } from '../atendimento/atendimento.dto';
import { SoapResponseDto } from '../soap/soap.dto';

export class TimelineEventResponseDto {
    id: number;
    data: Date;
    status: string;
    tipo_atendimento: string;
    unidade_nome: string;
    profissional_nome: string | null;
    profissional_conselho?: string | null;
    queixa_principal: string | null;

    // Detalhes clínicos agregados (se houver)
    triagem_resumo?: any; // Peso, Altura, PA, Temp, IMC, Classificação
    soap_resumo?: {
        diagnosticos: string[]; // Lista de CIDs (ex: "I10 - Essencial (primária) hipertensão")
        medicamentos: string[]; // Lista de Medicamentos e posologia
        exames: string[];       // Lista de Exames solicitados
        subjetivo: string | null;
        plano_notas: string | null;
    } | null;
}

export class HistoricoClinicoResponseDto {
    cidadao_id: number;
    nome_completo: string;
    total_atendimentos: number;
    timeline: TimelineEventResponseDto[];
}
