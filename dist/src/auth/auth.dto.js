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
exports.UsuarioAuthDto = exports.AuthResponseDto = exports.RefreshTokenDto = exports.LoginDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class LoginDto {
    email;
    senha;
    static _OPENAPI_METADATA_FACTORY() {
        return { email: { required: true, type: () => String, format: "email" }, senha: { required: true, type: () => String, minLength: 6 } };
    }
}
exports.LoginDto = LoginDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Email é obrigatório' }),
    (0, class_validator_1.IsEmail)({}, { message: 'Email inválido' }),
    __metadata("design:type", String)
], LoginDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Senha é obrigatória' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(6, { message: 'Senha deve ter no mínimo 6 caracteres' }),
    __metadata("design:type", String)
], LoginDto.prototype, "senha", void 0);
class RefreshTokenDto {
    refresh_token;
    static _OPENAPI_METADATA_FACTORY() {
        return { refresh_token: { required: true, type: () => String } };
    }
}
exports.RefreshTokenDto = RefreshTokenDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Refresh token é obrigatório' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RefreshTokenDto.prototype, "refresh_token", void 0);
class AuthResponseDto {
    access_token;
    refresh_token;
    expires_in;
    usuario;
    static _OPENAPI_METADATA_FACTORY() {
        return { access_token: { required: true, type: () => String }, refresh_token: { required: true, type: () => String }, expires_in: { required: true, type: () => Number }, usuario: { required: true, type: () => require("./auth.dto").UsuarioAuthDto } };
    }
}
exports.AuthResponseDto = AuthResponseDto;
class UsuarioAuthDto {
    id;
    nome_completo;
    email;
    perfil;
    ubs_id;
    permissions;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Number }, nome_completo: { required: true, type: () => String }, email: { required: true, type: () => String }, perfil: { required: true, type: () => String }, ubs_id: { required: true, type: () => Number, nullable: true }, permissions: { required: true, type: () => [String] } };
    }
}
exports.UsuarioAuthDto = UsuarioAuthDto;
//# sourceMappingURL=auth.dto.js.map