"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HistoricoClinicoResponseDto = exports.TimelineEventResponseDto = void 0;
const openapi = require("@nestjs/swagger");
class TimelineEventResponseDto {
    id;
    data;
    status;
    tipo_atendimento;
    unidade_nome;
    profissional_nome;
    profissional_conselho;
    queixa_principal;
    triagem_resumo;
    soap_resumo;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, data: { required: true, type: () => Date }, status: { required: true, type: () => String }, tipo_atendimento: { required: true, type: () => String }, unidade_nome: { required: true, type: () => String }, profissional_nome: { required: true, type: () => String, nullable: true }, profissional_conselho: { required: false, type: () => String, nullable: true }, queixa_principal: { required: true, type: () => String, nullable: true }, triagem_resumo: { required: false, type: () => Object }, soap_resumo: { required: false, type: () => ({ diagnosticos: { required: true, type: () => [String] }, medicamentos: { required: true, type: () => [String] }, exames: { required: true, type: () => [String] }, subjetivo: { required: true, type: () => String, nullable: true }, plano_notas: { required: true, type: () => String, nullable: true } }), nullable: true } };
    }
}
exports.TimelineEventResponseDto = TimelineEventResponseDto;
class HistoricoClinicoResponseDto {
    cidadao_id;
    nome_completo;
    total_atendimentos;
    timeline;
    static _OPENAPI_METADATA_FACTORY() {
        return { cidadao_id: { required: true, type: () => Number }, nome_completo: { required: true, type: () => String }, total_atendimentos: { required: true, type: () => Number }, timeline: { required: true, type: () => [require("./historico.dto").TimelineEventResponseDto] } };
    }
}
exports.HistoricoClinicoResponseDto = HistoricoClinicoResponseDto;
//# sourceMappingURL=historico.dto.js.map