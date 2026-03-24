import { ConflictException, Injectable, InternalServerErrorException, NotFoundException, BadRequestException } from '@nestjs/common';
import { CidadaoRepository } from '../../infrastructure/repositories/cidadao/cidadao.repository';
import { LoggerService } from '../../shared/services/logger/logger.service';
import { CidadaoResponseDto, CreateCidadaoDto, UpdateCidadaoDto } from './cidadao.dto';

@Injectable()
export class CidadaoService {
    private readonly context = 'CidadaoService';

    constructor(
        private readonly repository: CidadaoRepository,
        private readonly logger: LoggerService,
    ) { }

    async create(dto: CreateCidadaoDto): Promise<CidadaoResponseDto> {
        this.logger.info(`Iniciando cadastro de cidadão: ${dto.nome_completo}`, this.context);

        // Validar se CPF já existe
        if (dto.cpf) {
            const existing = await this.repository.findByCpf(dto.cpf);
            if (existing.isRight()) {
                throw new ConflictException('Cidadão com este CPF já cadastrado');
            }
        }

        // Validar se CNS já existe
        if (dto.cns) {
            const existing = await this.repository.findByCns(dto.cns);
            if (existing.isRight()) {
                throw new ConflictException('Cidadão com este CNS já cadastrado');
            }
        }

        const data = {
            ...dto,
            data_nascimento: new Date(dto.data_nascimento),
        };

        const result = await this.repository.create(data);
        if (result.isLeft()) {
            throw new InternalServerErrorException('Não foi possível salvar os dados do cidadão');
        }

        return this.mapToDto(result.success);
    }

    async findById(id: number): Promise<CidadaoResponseDto> {
        const result = await this.repository.findById(id);
        if (result.isLeft()) {
            throw new NotFoundException('Cidadão não encontrado');
        }
        return this.mapToDto(result.success);
    }

    async findByCpfOrCns(search: string): Promise<CidadaoResponseDto> {
        // Tentar por CPF (11 dígitos)
        if (/^\d{11}$/.test(search)) {
            const result = await this.repository.findByCpf(search);
            if (result.isRight()) return this.mapToDto(result.success);
        }

        // Tentar por CNS (15 dígitos)
        if (/^\d{15}$/.test(search)) {
            const result = await this.repository.findByCns(search);
            if (result.isRight()) return this.mapToDto(result.success);
        }

        throw new NotFoundException('Nenhum cidadão encontrado com estes dados');
    }

    async list(search?: string, page: number = 1, limit: number = 10): Promise<{ items: CidadaoResponseDto[], total: number, page: number }> {
        const skip = (page - 1) * limit;
        const result = await this.repository.list({ search, skip, take: limit });

        if (result.isLeft()) {
            throw new InternalServerErrorException('Erro ao listar cidadãos');
        }

        const { items, total } = result.success;

        return {
            items: items.map(this.mapToDto),
            total,
            page,
        };
    }

    async update(id: number, dto: UpdateCidadaoDto): Promise<CidadaoResponseDto> {
        this.logger.info(`Atualizando cidadão ID: ${id}`, this.context);

        // Verificar se existe
        const existing = await this.repository.findById(id);
        if (existing.isLeft()) {
            throw new NotFoundException('Cidadão não encontrado');
        }

        const data = {
            ...dto,
            data_nascimento: new Date(dto.data_nascimento),
        };

        const result = await this.repository.update(id, data);
        if (result.isLeft()) {
            throw new InternalServerErrorException('Erro ao atualizar o cidadão');
        }

        return this.mapToDto(result.success);
    }

    // ─── Mapper (snake_case) ─────────────────────────────────────

    private mapToDto(entity: any): CidadaoResponseDto {
        return {
            id: entity.id,
            nome_completo: entity.nome_completo,
            nome_social: entity.nome_social,
            cpf: entity.cpf,
            cns: entity.cns,
            data_nascimento: entity.data_nascimento,
            sexo: entity.sexo,
            raca_cor: entity.raca_cor,
            nome_mae: entity.nome_mae,
            nome_pai: entity.nome_pai,
            telefone: entity.telefone,
            email: entity.email,
            endereco_logradouro: entity.endereco_logradouro,
            endereco_numero: entity.endereco_numero,
            endereco_complemento: entity.endereco_complemento,
            endereco_bairro: entity.endereco_bairro,
            endereco_cep: entity.endereco_cep,
            endereco_cidade: entity.endereco_cidade,
            endereco_uf: entity.endereco_uf,
            observacoes: entity.observacoes,
            ubs_referencia_id: entity.ubs_referencia_id,
            criado_em: entity.criado_em,
            atualizado_em: entity.atualizado_em,
        };
    }
}
