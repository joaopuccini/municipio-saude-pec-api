import { Injectable, NotFoundException, InternalServerErrorException, ConflictException } from '@nestjs/common';
import { AtendimentoRepository } from '../../infrastructure/repositories/atendimento/atendimento.repository';
import { TriagemRepository } from '../../infrastructure/repositories/triagem/triagem.repository';
import { LoggerService } from '../../shared/services/logger/logger.service';
import { AtendimentoResponseDto, CreateAtendimentoDto, TriagemDto } from './atendimento.dto';

@Injectable()
export class AtendimentoService {
    private readonly context = 'AtendimentoService';

    constructor(
        private readonly atendimentoRepo: AtendimentoRepository,
        private readonly triagemRepo: TriagemRepository,
        private readonly logger: LoggerService,
    ) { }

    async create(dto: CreateAtendimentoDto): Promise<AtendimentoResponseDto> {
        this.logger.info(`Abrindo atendimento para cidadão: ${dto.cidadao_id} na UBS ${dto.ubs_id}`, this.context);

        // Validar se já existe atendimento em aberto para o mesmo cidadão na mesma UBS hoje
        // (Poderia ter regra de apenas um em aberto, etc. Por agora permitimos múltiplos eventos).

        const result = await this.atendimentoRepo.create(dto);
        if (result.isLeft()) {
            throw new InternalServerErrorException('Erro ao iniciar atendimento');
        }

        return this.mapToDto(result.success);
    }

    async listWaitlist(ubs_id: number): Promise<AtendimentoResponseDto[]> {
        const result = await this.atendimentoRepo.listWaitlist({ ubs_id });
        if (result.isLeft()) {
            throw new InternalServerErrorException('Erro ao listar fila de espera');
        }
        return result.success.map((atend: any) => this.mapToDto(atend));
    }

    async findById(id: number): Promise<AtendimentoResponseDto> {
        const result = await this.atendimentoRepo.findById(id);
        if (result.isLeft()) {
            throw new NotFoundException('Atendimento não encontrado');
        }
        return this.mapToDto(result.success);
    }

    async saveTriagem(profissional_id: number, dto: TriagemDto): Promise<AtendimentoResponseDto> {
        this.logger.info(`Salvando triagem para atendimento: ${dto.atendimento_id}`, this.context);

        // 1. Verificar atendimento
        const atendimentoRes = await this.atendimentoRepo.findById(dto.atendimento_id);
        if (atendimentoRes.isLeft()) {
            throw new NotFoundException('Atendimento não encontrado');
        }

        const atendimento = atendimentoRes.success;
        if (atendimento.status === 'FINALIZADO' || atendimento.status === 'CANCELADO') {
            throw new ConflictException('Não é possível triar um atendimento finalizado ou cancelado');
        }

        // 2. Calcular IMC se peso e altura estiverem presentes (e converter Decimals)
        let imc: number | undefined;
        if (dto.peso && dto.altura && dto.altura > 0) {
            imc = Number((dto.peso / (dto.altura * dto.altura)).toFixed(2));
        }

        // 3. Salvar Triagem
        const triagemData = {
            ...dto,
            imc,
            profissional_id,
        };

        const triagemRes = await this.triagemRepo.create(triagemData);
        if (triagemRes.isLeft()) {
            throw new InternalServerErrorException('Erro ao salvar sinais vitais');
        }

        // 4. Atualizar status do atendimento para AGUARDANDO_ATENDIMENTO (Fila do Médico)
        await this.atendimentoRepo.updateStatus(dto.atendimento_id, 'AGUARDANDO_ATENDIMENTO');

        // 5. Retornar atendimento atualizado
        const updated = await this.atendimentoRepo.findById(dto.atendimento_id);
        return this.mapToDto(updated.isRight() ? updated.success : atendimento);
    }

    // ─── Helpers ────────────────────────────────────────────────

    private mapToDto(entity: any): AtendimentoResponseDto {
        return {
            id: entity.id,
            cidadao_id: entity.cidadao_id,
            ubs_id: entity.ubs_id,
            status: entity.status,
            tipo: entity.tipo,
            prioridade: entity.prioridade,
            queixa_principal: entity.queixa_principal,
            criado_em: entity.criado_em,
            cidadao: entity.cidadao, // Repositório já retorna o join se presente
            triagem: entity.triagem ? {
                ...entity.triagem,
                peso: entity.triagem.peso ? Number(entity.triagem.peso) : null,
                altura: entity.triagem.altura ? Number(entity.triagem.altura) : null,
                imc: entity.triagem.imc ? Number(entity.triagem.imc) : null,
                temperatura: entity.triagem.temperatura ? Number(entity.triagem.temperatura) : null,
            } : undefined,
        };
    }
}
