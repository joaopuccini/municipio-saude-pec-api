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
exports.ExameResponseDto = exports.PrescricaoResponseDto = exports.DiagnosticoResponseDto = exports.SoapResponseDto = exports.CreateSoapDto = exports.ExameDto = exports.PrescricaoDto = exports.DiagnosticoDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class DiagnosticoDto {
    cid_codigo;
    cid_nome;
    e_principal;
    static _OPENAPI_METADATA_FACTORY() {
        return { cid_codigo: { required: true, type: () => String }, cid_nome: { required: false, type: () => String }, e_principal: { required: false, type: () => Boolean } };
    }
}
exports.DiagnosticoDto = DiagnosticoDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Código CID é obrigatório' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DiagnosticoDto.prototype, "cid_codigo", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DiagnosticoDto.prototype, "cid_nome", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], DiagnosticoDto.prototype, "e_principal", void 0);
class PrescricaoDto {
    medicamento_nome;
    posologia;
    quantidade;
    uso_continuo;
    static _OPENAPI_METADATA_FACTORY() {
        return { medicamento_nome: { required: true, type: () => String }, posologia: { required: true, type: () => String }, quantidade: { required: false, type: () => String }, uso_continuo: { required: false, type: () => Boolean } };
    }
}
exports.PrescricaoDto = PrescricaoDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Medicamento é obrigatório' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PrescricaoDto.prototype, "medicamento_nome", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Posologia é obrigatória' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PrescricaoDto.prototype, "posologia", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PrescricaoDto.prototype, "quantidade", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], PrescricaoDto.prototype, "uso_continuo", void 0);
class ExameDto {
    exame_nome;
    justificativa;
    urgente;
    static _OPENAPI_METADATA_FACTORY() {
        return { exame_nome: { required: true, type: () => String }, justificativa: { required: false, type: () => String }, urgente: { required: false, type: () => Boolean } };
    }
}
exports.ExameDto = ExameDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Exame é obrigatório' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ExameDto.prototype, "exame_nome", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ExameDto.prototype, "justificativa", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], ExameDto.prototype, "urgente", void 0);
class CreateSoapDto {
    atendimento_id;
    subjetivo;
    objetivo_notas;
    avaliacao_notas;
    plano_notas;
    diagnosticos;
    prescricoes;
    exames;
    static _OPENAPI_METADATA_FACTORY() {
        return { atendimento_id: { required: true, type: () => Number }, subjetivo: { required: false, type: () => String }, objetivo_notas: { required: false, type: () => String }, avaliacao_notas: { required: false, type: () => String }, plano_notas: { required: false, type: () => String }, diagnosticos: { required: false, type: () => [require("./soap.dto").DiagnosticoDto] }, prescricoes: { required: false, type: () => [require("./soap.dto").PrescricaoDto] }, exames: { required: false, type: () => [require("./soap.dto").ExameDto] } };
    }
}
exports.CreateSoapDto = CreateSoapDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Atendimento é obrigatório' }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateSoapDto.prototype, "atendimento_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateSoapDto.prototype, "subjetivo", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateSoapDto.prototype, "objetivo_notas", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateSoapDto.prototype, "avaliacao_notas", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateSoapDto.prototype, "plano_notas", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => DiagnosticoDto),
    __metadata("design:type", Array)
], CreateSoapDto.prototype, "diagnosticos", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => PrescricaoDto),
    __metadata("design:type", Array)
], CreateSoapDto.prototype, "prescricoes", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => ExameDto),
    __metadata("design:type", Array)
], CreateSoapDto.prototype, "exames", void 0);
class SoapResponseDto {
    id;
    atendimento_id;
    profissional_id;
    subjetivo;
    objetivo_notas;
    avaliacao_notas;
    plano_notas;
    diagnosticos;
    prescricoes;
    exames;
    criado_em;
    atualizado_em;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, atendimento_id: { required: true, type: () => Number }, profissional_id: { required: true, type: () => Number }, subjetivo: { required: true, type: () => String, nullable: true }, objetivo_notas: { required: true, type: () => String, nullable: true }, avaliacao_notas: { required: true, type: () => String, nullable: true }, plano_notas: { required: true, type: () => String, nullable: true }, diagnosticos: { required: true, type: () => [require("./soap.dto").DiagnosticoResponseDto] }, prescricoes: { required: true, type: () => [require("./soap.dto").PrescricaoResponseDto] }, exames: { required: true, type: () => [require("./soap.dto").ExameResponseDto] }, criado_em: { required: true, type: () => Date }, atualizado_em: { required: true, type: () => Date } };
    }
}
exports.SoapResponseDto = SoapResponseDto;
class DiagnosticoResponseDto {
    id;
    cid_codigo;
    cid_nome;
    e_principal;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, cid_codigo: { required: true, type: () => String }, cid_nome: { required: true, type: () => String, nullable: true }, e_principal: { required: true, type: () => Boolean } };
    }
}
exports.DiagnosticoResponseDto = DiagnosticoResponseDto;
class PrescricaoResponseDto {
    id;
    medicamento_nome;
    posologia;
    quantidade;
    uso_continuo;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, medicamento_nome: { required: true, type: () => String }, posologia: { required: true, type: () => String }, quantidade: { required: true, type: () => String, nullable: true }, uso_continuo: { required: true, type: () => Boolean } };
    }
}
exports.PrescricaoResponseDto = PrescricaoResponseDto;
class ExameResponseDto {
    id;
    exame_nome;
    justificativa;
    urgente;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, exame_nome: { required: true, type: () => String }, justificativa: { required: true, type: () => String, nullable: true }, urgente: { required: true, type: () => Boolean } };
    }
}
exports.ExameResponseDto = ExameResponseDto;
//# sourceMappingURL=soap.dto.js.map