import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { DocumentoRepository } from '../../infrastructure/repositories/documento/documento.repository';
import { LoggerService } from '../../shared/services/logger/logger.service';
import { CreateDocumentoDto, DocumentoResponseDto } from './documento.dto';
import * as crypto from 'crypto';

@Injectable()
export class DocumentoService {
    private readonly context = 'DocumentoService';

    constructor(
        private readonly repository: DocumentoRepository,
        private readonly logger: LoggerService,
    ) { }

    async create(profissional_id: number, dto: CreateDocumentoDto): Promise<DocumentoResponseDto> {
        this.logger.info(`Gerando documento clínico para o atendimento ${dto.atendimento_id}`, this.context);

        // Gerar um hash único para autenticação futura do PDF/QR Code
        const authHash = crypto.createHash('sha256')
            .update(`${dto.atendimento_id}-${profissional_id}-${Date.now()}`)
            .digest('hex')
            .substring(0, 16)
            .toUpperCase();

        const data = {
            ...dto,
            profissional_id,
            autenticacao_hash: authHash,
        };

        const result = await this.repository.create(data);
        if (result.isLeft()) {
            throw new InternalServerErrorException('Erro ao emitir o documento clínico');
        }

        return this.mapToDto(result.success);
    }

    async findByAtendimento(atendimento_id: number): Promise<DocumentoResponseDto[]> {
        const result = await this.repository.findByAtendimento(atendimento_id);
        if (result.isLeft()) {
            throw new InternalServerErrorException('Erro ao listar documentos');
        }
        return result.success.map(this.mapToDto);
    }

    async findById(id: number): Promise<DocumentoResponseDto> {
        const result = await this.repository.findById(id);
        if (result.isLeft()) {
            throw new NotFoundException('Documento não encontrado');
        }
        return this.mapToDto(result.success);
    }

    // ─── Simplificador de DTO (Mapper) ──────────────────────────

    private mapToDto(entity: any): DocumentoResponseDto {
        return {
            id: entity.id,
            atendimento_id: entity.atendimento_id,
            profissional_id: entity.profissional_id,
            tipo: entity.tipo,
            conteudo: entity.conteudo,
            cid_codigo: entity.cid_codigo,
            dias_afastamento: entity.dias_afastamento,
            autenticacao_hash: entity.autenticacao_hash,
            criado_em: entity.criado_em,

            // Enriquecimento do DTO se presente via Joins
            profissional_nome: entity.profissional?.nome_completo,
            profissional_conselho: entity.profissional?.conselho_numero,
            cidadao_nome: entity.atendimento?.cidadao?.nome_completo,
            unidade_nome: entity.atendimento?.ubs?.nome,
        };
    }
}
