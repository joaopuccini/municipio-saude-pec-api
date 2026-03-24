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
exports.TriagemResponseDto = exports.AtendimentoResponseDto = exports.TriagemDto = exports.CreateAtendimentoDto = exports.StatusAtendimentoEnum = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
var StatusAtendimentoEnum;
(function (StatusAtendimentoEnum) {
    StatusAtendimentoEnum["AGUARDANDO_TRIAGEM"] = "AGUARDANDO_TRIAGEM";
    StatusAtendimentoEnum["NA_TRIAGEM"] = "NA_TRIAGEM";
    StatusAtendimentoEnum["AGUARDANDO_ATENDIMENTO"] = "AGUARDANDO_ATENDIMENTO";
    StatusAtendimentoEnum["EM_ATENDIMENTO"] = "EM_ATENDIMENTO";
    StatusAtendimentoEnum["FINALIZADO"] = "FINALIZADO";
    StatusAtendimentoEnum["CANCELADO"] = "CANCELADO";
})(StatusAtendimentoEnum || (exports.StatusAtendimentoEnum = StatusAtendimentoEnum = {}));
class CreateAtendimentoDto {
    cidadao_id;
    ubs_id;
    tipo;
    prioridade;
    queixa_principal;
    static _OPENAPI_METADATA_FACTORY() {
        return { cidadao_id: { required: true, type: () => Number }, ubs_id: { required: true, type: () => Number }, tipo: { required: false, type: () => String }, prioridade: { required: false, type: () => Number, minimum: 0, maximum: 2 }, queixa_principal: { required: false, type: () => String } };
    }
}
exports.CreateAtendimentoDto = CreateAtendimentoDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Cidadão é obrigatório' }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateAtendimentoDto.prototype, "cidadao_id", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'UBS é obrigatória' }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateAtendimentoDto.prototype, "ubs_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateAtendimentoDto.prototype, "tipo", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(2),
    __metadata("design:type", Number)
], CreateAtendimentoDto.prototype, "prioridade", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateAtendimentoDto.prototype, "queixa_principal", void 0);
class TriagemDto {
    atendimento_id;
    peso;
    altura;
    temperatura;
    frequencia_cardiaca;
    frequencia_respiratoria;
    pressao_arterial_sistolica;
    pressao_arterial_diastolica;
    saturacao_o2;
    glicemia_capilar;
    alergias;
    classificacao_risco;
    observacoes;
    static _OPENAPI_METADATA_FACTORY() {
        return { atendimento_id: { required: true, type: () => Number }, peso: { required: false, type: () => Number }, altura: { required: false, type: () => Number }, temperatura: { required: false, type: () => Number }, frequencia_cardiaca: { required: false, type: () => Number }, frequencia_respiratoria: { required: false, type: () => Number }, pressao_arterial_sistolica: { required: false, type: () => Number }, pressao_arterial_diastolica: { required: false, type: () => Number }, saturacao_o2: { required: false, type: () => Number }, glicemia_capilar: { required: false, type: () => Number }, alergias: { required: false, type: () => String }, classificacao_risco: { required: false, type: () => String }, observacoes: { required: false, type: () => String } };
    }
}
exports.TriagemDto = TriagemDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Atendimento é obrigatório' }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], TriagemDto.prototype, "atendimento_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({}, { message: 'Peso inválido' }),
    __metadata("design:type", Number)
], TriagemDto.prototype, "peso", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({}, { message: 'Altura inválida' }),
    __metadata("design:type", Number)
], TriagemDto.prototype, "altura", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({}, { message: 'Temperatura inválida' }),
    __metadata("design:type", Number)
], TriagemDto.prototype, "temperatura", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], TriagemDto.prototype, "frequencia_cardiaca", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], TriagemDto.prototype, "frequencia_respiratoria", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], TriagemDto.prototype, "pressao_arterial_sistolica", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], TriagemDto.prototype, "pressao_arterial_diastolica", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], TriagemDto.prototype, "saturacao_o2", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], TriagemDto.prototype, "glicemia_capilar", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TriagemDto.prototype, "alergias", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TriagemDto.prototype, "classificacao_risco", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TriagemDto.prototype, "observacoes", void 0);
class AtendimentoResponseDto {
    id;
    cidadao_id;
    ubs_id;
    status;
    tipo;
    prioridade;
    queixa_principal;
    criado_em;
    cidadao;
    triagem;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, cidadao_id: { required: true, type: () => Number }, ubs_id: { required: true, type: () => Number }, status: { required: true, type: () => String }, tipo: { required: true, type: () => String }, prioridade: { required: true, type: () => Number }, queixa_principal: { required: true, type: () => String, nullable: true }, criado_em: { required: true, type: () => Date }, cidadao: { required: false, type: () => Object }, triagem: { required: false, type: () => require("./atendimento.dto").TriagemResponseDto } };
    }
}
exports.AtendimentoResponseDto = AtendimentoResponseDto;
class TriagemResponseDto {
    id;
    atendimento_id;
    profissional_id;
    peso;
    altura;
    imc;
    temperatura;
    frequencia_cardiaca;
    frequencia_respiratoria;
    pressao_arterial_sistolica;
    pressao_arterial_diastolica;
    saturacao_o2;
    glicemia_capilar;
    alergias;
    classificacao_risco;
    observacoes;
    criado_em;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, atendimento_id: { required: true, type: () => Number }, profissional_id: { required: true, type: () => Number }, peso: { required: true, type: () => Number, nullable: true }, altura: { required: true, type: () => Number, nullable: true }, imc: { required: true, type: () => Number, nullable: true }, temperatura: { required: true, type: () => Number, nullable: true }, frequencia_cardiaca: { required: true, type: () => Number, nullable: true }, frequencia_respiratoria: { required: true, type: () => Number, nullable: true }, pressao_arterial_sistolica: { required: true, type: () => Number, nullable: true }, pressao_arterial_diastolica: { required: true, type: () => Number, nullable: true }, saturacao_o2: { required: true, type: () => Number, nullable: true }, glicemia_capilar: { required: true, type: () => Number, nullable: true }, alergias: { required: true, type: () => String, nullable: true }, classificacao_risco: { required: true, type: () => String, nullable: true }, observacoes: { required: true, type: () => String, nullable: true }, criado_em: { required: true, type: () => Date } };
    }
}
exports.TriagemResponseDto = TriagemResponseDto;
//# sourceMappingURL=atendimento.dto.js.map