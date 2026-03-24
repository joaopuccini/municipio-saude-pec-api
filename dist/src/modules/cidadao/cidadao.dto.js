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
exports.CidadaoResponseDto = exports.UpdateCidadaoDto = exports.CreateCidadaoDto = exports.SexoEnum = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
var SexoEnum;
(function (SexoEnum) {
    SexoEnum["M"] = "M";
    SexoEnum["F"] = "F";
    SexoEnum["O"] = "O";
})(SexoEnum || (exports.SexoEnum = SexoEnum = {}));
class CreateCidadaoDto {
    nome_completo;
    nome_social;
    cpf;
    cns;
    data_nascimento;
    sexo;
    raca_cor;
    nome_mae;
    nome_pai;
    telefone;
    email;
    endereco_logradouro;
    endereco_numero;
    endereco_complemento;
    endereco_bairro;
    endereco_cep;
    endereco_cidade;
    endereco_uf;
    observacoes;
    ubs_referencia_id;
    static _OPENAPI_METADATA_FACTORY() {
        return { nome_completo: { required: true, type: () => String }, nome_social: { required: false, type: () => String }, cpf: { required: false, type: () => String, pattern: "/^\\d{11}$/" }, cns: { required: false, type: () => String, pattern: "/^\\d{15}$/" }, data_nascimento: { required: true, type: () => String }, sexo: { required: true, type: () => String }, raca_cor: { required: false, type: () => String }, nome_mae: { required: false, type: () => String }, nome_pai: { required: false, type: () => String }, telefone: { required: false, type: () => String }, email: { required: false, type: () => String, format: "email" }, endereco_logradouro: { required: false, type: () => String }, endereco_numero: { required: false, type: () => String }, endereco_complemento: { required: false, type: () => String }, endereco_bairro: { required: false, type: () => String }, endereco_cep: { required: false, type: () => String }, endereco_cidade: { required: false, type: () => String }, endereco_uf: { required: false, type: () => String }, observacoes: { required: false, type: () => String }, ubs_referencia_id: { required: false, type: () => Number } };
    }
}
exports.CreateCidadaoDto = CreateCidadaoDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Nome completo é obrigatório' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "nome_completo", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "nome_social", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{11}$/, { message: 'CPF inválido (deve ter 11 dígitos)' }),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "cpf", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d{15}$/, { message: 'CNS inválido (deve ter 15 dígitos)' }),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "cns", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Data de nascimento é obrigatória' }),
    (0, class_validator_1.IsDateString)({}, { message: 'Data de nascimento inválida' }),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "data_nascimento", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Sexo é obrigatório' }),
    (0, class_validator_1.IsEnum)(SexoEnum, { message: 'Sexo deve ser M, F ou O' }),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "sexo", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "raca_cor", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "nome_mae", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "nome_pai", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "telefone", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)({}, { message: 'Email inválido' }),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "endereco_logradouro", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "endereco_numero", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "endereco_complemento", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "endereco_bairro", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "endereco_cep", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "endereco_cidade", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "endereco_uf", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCidadaoDto.prototype, "observacoes", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateCidadaoDto.prototype, "ubs_referencia_id", void 0);
class UpdateCidadaoDto extends CreateCidadaoDto {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateCidadaoDto = UpdateCidadaoDto;
class CidadaoResponseDto {
    id;
    nome_completo;
    nome_social;
    cpf;
    cns;
    data_nascimento;
    sexo;
    raca_cor;
    nome_mae;
    nome_pai;
    telefone;
    email;
    endereco_completo;
    endereco_logradouro;
    endereco_numero;
    endereco_complemento;
    endereco_bairro;
    endereco_cep;
    endereco_cidade;
    endereco_uf;
    observacoes;
    ubs_referencia_id;
    criado_em;
    atualizado_em;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, nome_completo: { required: true, type: () => String }, nome_social: { required: true, type: () => String, nullable: true }, cpf: { required: true, type: () => String, nullable: true }, cns: { required: true, type: () => String, nullable: true }, data_nascimento: { required: true, type: () => Date }, sexo: { required: true, type: () => String }, raca_cor: { required: true, type: () => String, nullable: true }, nome_mae: { required: true, type: () => String, nullable: true }, nome_pai: { required: true, type: () => String, nullable: true }, telefone: { required: true, type: () => String, nullable: true }, email: { required: true, type: () => String, nullable: true }, endereco_completo: { required: false, type: () => String }, endereco_logradouro: { required: true, type: () => String, nullable: true }, endereco_numero: { required: true, type: () => String, nullable: true }, endereco_complemento: { required: true, type: () => String, nullable: true }, endereco_bairro: { required: true, type: () => String, nullable: true }, endereco_cep: { required: true, type: () => String, nullable: true }, endereco_cidade: { required: true, type: () => String, nullable: true }, endereco_uf: { required: true, type: () => String, nullable: true }, observacoes: { required: true, type: () => String, nullable: true }, ubs_referencia_id: { required: true, type: () => Number, nullable: true }, criado_em: { required: true, type: () => Date }, atualizado_em: { required: true, type: () => Date } };
    }
}
exports.CidadaoResponseDto = CidadaoResponseDto;
//# sourceMappingURL=cidadao.dto.js.map