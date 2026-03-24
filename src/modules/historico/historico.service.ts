import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { HistoricoRepository } from '../../infrastructure/repositories/historico/historico.repository';
import { LoggerService } from '../../shared/services/logger/logger.service';
import { HistoricoClinicoResponseDto, TimelineEventResponseDto } from './historico.dto';

@Injectable()
export class HistoricoService {
    private readonly context = 'HistoricoService';

    constructor(
        private readonly repository: HistoricoRepository,
        private readonly logger: LoggerService,
    ) { }

    async getCidadaoHistory(cidadao_id: number): Promise<HistoricoClinicoResponseDto> {
        this.logger.info(`Gerando linha do tempo clínica do cidadão ID: ${cidadao_id}`, this.context);

        const result = await this.repository.findTimelineByCidadaoId(cidadao_id);
        if (result.isLeft()) {
            if (result.error.message === 'Cidadão não encontrado') {
                throw new NotFoundException('Cidadão não encontrado');
            }
            throw new InternalServerErrorException('Erro ao buscar linha do tempo clínica');
        }

        const { cidadao, atendimentos, total } = result.success;

        const timeline: TimelineEventResponseDto[] = atendimentos.map((atend: any) => {
            const event: TimelineEventResponseDto = {
                id: atend.id,
                data: atend.criado_em,
                status: atend.status,
                tipo_atendimento: atend.tipo,
                unidade_nome: atend.ubs.nome,
                profissional_nome: atend.profissional ? atend.profissional.nome_completo : null,
                profissional_conselho: atend.profissional ? atend.profissional.conselho_numero : null,
                queixa_principal: atend.queixa_principal,

                // Detalhes clínicos agregados (se houver)
                triagem_resumo: atend.triagem ? {
                    peso: atend.triagem.peso ? Number(atend.triagem.peso) : null,
                    altura: atend.triagem.altura ? Number(atend.triagem.altura) : null,
                    imc: atend.triagem.imc ? Number(atend.triagem.imc) : null,
                    temperatura: atend.triagem.temperatura ? Number(atend.triagem.temperatura) : null,
                    classificacao: atend.triagem.classificacao_risco,
                    alergias: atend.triagem.alergias,
                } : null,

                soap_resumo: atend.soap ? {
                    subjetivo: atend.soap.subjetivo,
                    plano_notas: atend.soap.plano_notas,
                    diagnosticos: atend.soap.diagnosticos.map((d: any) => `${d.cid_codigo}${d.cid_nome ? ` - ${d.cid_nome}` : ''}`),
                    medicamentos: atend.soap.prescricoes.map((p: any) => `${p.medicamento_nome} (${p.posologia}${p.quantidade ? `, Qtd: ${p.quantidade}` : ''})`),
                    exames: atend.soap.exames.map((e: any) => `${e.exame_nome}${e.urgente ? ' [URGENTE]' : ''}`),
                } : null,
            };

            return event;
        });

        return {
            cidadao_id: cidadao.id,
            nome_completo: cidadao.nome_completo,
            total_atendimentos: total,
            timeline,
        };
    }
}
