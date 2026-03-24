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
exports.DocumentoResponseDto = exports.CreateDocumentoDto = exports.TipoDocumentoClinicoEnum = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
var TipoDocumentoClinicoEnum;
(function (TipoDocumentoClinicoEnum) {
    TipoDocumentoClinicoEnum["ATESTADO"] = "ATESTADO";
    TipoDocumentoClinicoEnum["DECLARACAO_COMPARECIMENTO"] = "DECLARACAO_COMPARECIMENTO";
    TipoDocumentoClinicoEnum["RELATORIO_MEDICO"] = "RELATORIO_MEDICO";
    TipoDocumentoClinicoEnum["RECEITA_CONTROLE_ESPECIAL"] = "RECEITA_CONTROLE_ESPECIAL";
})(TipoDocumentoClinicoEnum || (exports.TipoDocumentoClinicoEnum = TipoDocumentoClinicoEnum = {}));
class CreateDocumentoDto {
    atendimento_id;
    tipo;
    conteudo;
    cid_codigo;
    dias_afastamento;
    static _OPENAPI_METADATA_FACTORY() {
        return { atendimento_id: { required: true, type: () => Number }, tipo: { required: true, enum: require("./documento.dto").TipoDocumentoClinicoEnum }, conteudo: { required: true, type: () => String }, cid_codigo: { required: false, type: () => String }, dias_afastamento: { required: false, type: () => Number, minimum: 0 } };
    }
}
exports.CreateDocumentoDto = CreateDocumentoDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Atendimento é obrigatório' }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateDocumentoDto.prototype, "atendimento_id", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Tipo de documento é obrigatório' }),
    (0, class_validator_1.IsEnum)(TipoDocumentoClinicoEnum),
    __metadata("design:type", String)
], CreateDocumentoDto.prototype, "tipo", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Conteúdo é obrigatório' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDocumentoDto.prototype, "conteudo", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDocumentoDto.prototype, "cid_codigo", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateDocumentoDto.prototype, "dias_afastamento", void 0);
class DocumentoResponseDto {
    id;
    atendimento_id;
    profissional_id;
    tipo;
    conteudo;
    cid_codigo;
    dias_afastamento;
    autenticacao_hash;
    criado_em;
    profissional_nome;
    profissional_conselho;
    cidadao_nome;
    unidade_nome;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, atendimento_id: { required: true, type: () => Number }, profissional_id: { required: true, type: () => Number }, tipo: { required: true, type: () => String }, conteudo: { required: true, type: () => String }, cid_codigo: { required: true, type: () => String, nullable: true }, dias_afastamento: { required: true, type: () => Number, nullable: true }, autenticacao_hash: { required: true, type: () => String, nullable: true }, criado_em: { required: true, type: () => Date }, profissional_nome: { required: false, type: () => String }, profissional_conselho: { required: false, type: () => String }, cidadao_nome: { required: false, type: () => String }, unidade_nome: { required: false, type: () => String } };
    }
}
exports.DocumentoResponseDto = DocumentoResponseDto;
//# sourceMappingURL=documento.dto.js.map