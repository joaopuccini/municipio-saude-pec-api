import { Injectable, NotFoundException, InternalServerErrorException, ConflictException } from '@nestjs/common';
import { SoapRepository } from '../../infrastructure/repositories/soap/soap.repository';
import { AtendimentoRepository } from '../../infrastructure/repositories/atendimento/atendimento.repository';
import { LoggerService } from '../../shared/services/logger/logger.service';
import { CreateSoapDto, SoapResponseDto } from './soap.dto';

@Injectable()
export class SoapService {
    private readonly context = 'SoapService';

    constructor(
        private readonly soapRepo: SoapRepository,
        private readonly atendimentoRepo: AtendimentoRepository,
        private readonly logger: LoggerService,
    ) { }

    async create(profissional_id: number, dto: CreateSoapDto): Promise<SoapResponseDto> {
        this.logger.info(`Finalizando atendimento ${dto.atendimento_id} com SOAP e Diagnóstico`, this.context);

        // 1. Verificar atendimento
        const atendimentoRes = await this.atendimentoRepo.findById(dto.atendimento_id);
        if (atendimentoRes.isLeft()) {
            throw new NotFoundException('Atendimento não encontrado');
        }

        const atendimento = atendimentoRes.success;
        if (atendimento.status === 'FINALIZADO' || atendimento.status === 'CANCELADO') {
            throw new ConflictException('Atendimento já foi finalizado ou cancelado');
        }

        // 2. Salvar SOAP e registros dependentes (transação no repo)
        const result = await this.soapRepo.create({
            ...dto,
            profissional_id,
        });

        if (result.isLeft()) {
            throw new InternalServerErrorException('Erro ao salvar os registros clínicos');
        }

        // 3. Atualizar status do atendimento para FINALIZADO
        await this.atendimentoRepo.updateStatus(dto.atendimento_id, 'FINALIZADO', profissional_id);

        return this.mapToDto(result.success);
    }

    async findByAtendimento(atendimento_id: number): Promise<SoapResponseDto> {
        const result = await this.soapRepo.findByAtendimento(atendimento_id);
        if (result.isLeft()) {
            throw new NotFoundException('Registro SOAP não encontrado');
        }
        return this.mapToDto(result.success);
    }

    // ─── Mapper (snake_case) ─────────────────────────────────────

    private mapToDto(entity: any): SoapResponseDto {
        return {
            id: entity.id,
            atendimento_id: entity.atendimento_id,
            profissional_id: entity.profissional_id,
            subjetivo: entity.subjetivo,
            objetivo_notas: entity.objetivo_notas,
            avaliacao_notas: entity.avaliacao_notas,
            plano_notas: entity.plano_notas,
            diagnosticos: entity.diagnosticos || [],
            prescricoes: entity.prescricoes || [],
            exames: entity.exames || [],
            criado_em: entity.criado_em,
            atualizado_em: entity.atualizado_em,
        };
    }
}
