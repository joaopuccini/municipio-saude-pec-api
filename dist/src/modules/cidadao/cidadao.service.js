"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CidadaoService = void 0;
const common_1 = require("@nestjs/common");
const cidadao_repository_1 = require("../../infrastructure/repositories/cidadao/cidadao.repository");
const logger_service_1 = require("../../shared/services/logger/logger.service");
let CidadaoService = class CidadaoService {
    repository;
    logger;
    context = 'CidadaoService';
    constructor(repository, logger) {
        this.repository = repository;
        this.logger = logger;
    }
    async create(dto) {
        this.logger.info(`Iniciando cadastro de cidadão: ${dto.nome_completo}`, this.context);
        if (dto.cpf) {
            const existing = await this.repository.findByCpf(dto.cpf);
            if (existing.isRight()) {
                throw new common_1.ConflictException('Cidadão com este CPF já cadastrado');
            }
        }
        if (dto.cns) {
            const existing = await this.repository.findByCns(dto.cns);
            if (existing.isRight()) {
                throw new common_1.ConflictException('Cidadão com este CNS já cadastrado');
            }
        }
        const data = {
            ...dto,
            data_nascimento: new Date(dto.data_nascimento),
        };
        const result = await this.repository.create(data);
        if (result.isLeft()) {
            throw new common_1.InternalServerErrorException('Não foi possível salvar os dados do cidadão');
        }
        return this.mapToDto(result.success);
    }
    async findById(id) {
        const result = await this.repository.findById(id);
        if (result.isLeft()) {
            throw new common_1.NotFoundException('Cidadão não encontrado');
        }
        return this.mapToDto(result.success);
    }
    async findByCpfOrCns(search) {
        if (/^\d{11}$/.test(search)) {
            const result = await this.repository.findByCpf(search);
            if (result.isRight())
                return this.mapToDto(result.success);
        }
        if (/^\d{15}$/.test(search)) {
            const result = await this.repository.findByCns(search);
            if (result.isRight())
                return this.mapToDto(result.success);
        }
        throw new common_1.NotFoundException('Nenhum cidadão encontrado com estes dados');
    }
    async list(search, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const result = await this.repository.list({ search, skip, take: limit });
        if (result.isLeft()) {
            throw new common_1.InternalServerErrorException('Erro ao listar cidadãos');
        }
        const { items, total } = result.success;
        return {
            items: items.map(this.mapToDto),
            total,
            page,
        };
    }
    async update(id, dto) {
        this.logger.info(`Atualizando cidadão ID: ${id}`, this.context);
        const existing = await this.repository.findById(id);
        if (existing.isLeft()) {
            throw new common_1.NotFoundException('Cidadão não encontrado');
        }
        const data = {
            ...dto,
            data_nascimento: new Date(dto.data_nascimento),
        };
        const result = await this.repository.update(id, data);
        if (result.isLeft()) {
            throw new common_1.InternalServerErrorException('Erro ao atualizar o cidadão');
        }
        return this.mapToDto(result.success);
    }
    mapToDto(entity) {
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
};
exports.CidadaoService = CidadaoService;
exports.CidadaoService = CidadaoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [cidadao_repository_1.CidadaoRepository,
        logger_service_1.LoggerService])
], CidadaoService);
//# sourceMappingURL=cidadao.service.js.map