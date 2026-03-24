"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const bcrypt = __importStar(require("bcrypt"));
const crypto = __importStar(require("crypto"));
const usuarios_repository_1 = require("../infrastructure/repositories/usuarios/usuarios.repository");
const logger_service_1 = require("../shared/services/logger/logger.service");
let AuthService = class AuthService {
    usuariosRepository;
    jwtService;
    configService;
    logger;
    context = 'AuthService';
    constructor(usuariosRepository, jwtService, configService, logger) {
        this.usuariosRepository = usuariosRepository;
        this.jwtService = jwtService;
        this.configService = configService;
        this.logger = logger;
    }
    async login(dto) {
        this.logger.info(`Tentativa de login para: ${dto.email}`, this.context);
        const result = await this.usuariosRepository.findByEmail(dto.email);
        if (result.isLeft()) {
            throw new common_1.UnauthorizedException('Credenciais inválidas');
        }
        const usuario = result.success;
        if (!usuario.ativo) {
            throw new common_1.UnauthorizedException('Usuário inativo. Entre em contato com o administrador.');
        }
        const senhaValida = await bcrypt.compare(dto.senha, usuario.senha_hash);
        if (!senhaValida) {
            throw new common_1.UnauthorizedException('Credenciais inválidas');
        }
        const permissions = usuario.perfil.permissoes.map((pp) => pp.permissao.slug);
        const tokens = await this.generateTokenPair(usuario, permissions);
        this.logger.info(`Login bem-sucedido: ${usuario.email} [${usuario.perfil.slug}]`, this.context);
        return {
            ...tokens,
            usuario: {
                id: usuario.id,
                nome_completo: usuario.nome_completo,
                email: usuario.email,
                perfil: usuario.perfil.slug,
                ubs_id: usuario.ubs_id,
                permissions,
            },
        };
    }
    async refresh(dto) {
        this.logger.info('Requisição de refresh token', this.context);
        let payload;
        try {
            payload = this.jwtService.verify(dto.refresh_token, {
                secret: this.configService.get('JWT_REFRESH_SECRET'),
            });
        }
        catch {
            throw new common_1.UnauthorizedException('Refresh token inválido ou expirado');
        }
        if (payload.tipo !== 'refresh') {
            throw new common_1.UnauthorizedException('Token inválido');
        }
        const tokenHash = this.hashToken(dto.refresh_token);
        const tokenResult = await this.usuariosRepository.findRefreshToken(tokenHash);
        if (tokenResult.isLeft()) {
            throw new common_1.UnauthorizedException('Refresh token não encontrado');
        }
        const storedToken = tokenResult.success;
        if (storedToken.revogado || new Date() > storedToken.expira_em) {
            throw new common_1.UnauthorizedException('Refresh token revogado ou expirado');
        }
        await this.usuariosRepository.revokeRefreshToken(tokenHash);
        const usuarioResult = await this.usuariosRepository.findById(payload.sub);
        if (usuarioResult.isLeft()) {
            throw new common_1.UnauthorizedException('Usuário não encontrado');
        }
        const usuario = usuarioResult.success;
        const permissions = usuario.perfil.permissoes.map((pp) => pp.permissao.slug);
        const tokens = await this.generateTokenPair(usuario, permissions);
        return {
            ...tokens,
            usuario: {
                id: usuario.id,
                nome_completo: usuario.nome_completo,
                email: usuario.email,
                perfil: usuario.perfil.slug,
                ubs_id: usuario.ubs_id,
                permissions,
            },
        };
    }
    async logout(usuarioId) {
        this.logger.info(`Logout do usuário: ${usuarioId}`, this.context);
        await this.usuariosRepository.revokeAllUserRefreshTokens(usuarioId);
        return { message: 'Logout realizado com sucesso' };
    }
    async generateTokenPair(usuario, permissions) {
        const payload = {
            sub: usuario.id,
            nome: usuario.nome_completo,
            email: usuario.email,
            perfil: usuario.perfil.slug,
            ubs_id: usuario.ubs_id,
            permissions,
            tipo: 'access',
        };
        const refreshPayload = { ...payload, tipo: 'refresh' };
        const secret = this.configService.get('JWT_SECRET');
        const refreshSecret = this.configService.get('JWT_REFRESH_SECRET');
        const expiresInStr = this.configService.get('JWT_EXPIRES_IN') || '8h';
        const refreshExpiresInStr = this.configService.get('JWT_REFRESH_EXPIRES_IN') || '7d';
        if (!secret || !refreshSecret) {
            throw new Error('JWT secrets não configuradas no ambiente!');
        }
        const [accessToken, refreshToken] = await Promise.all([
            this.jwtService.signAsync(payload, {
                secret,
                expiresIn: expiresInStr,
            }),
            this.jwtService.signAsync(refreshPayload, {
                secret: refreshSecret,
                expiresIn: refreshExpiresInStr,
            }),
        ]);
        const expiresIn = 8 * 60 * 60;
        const tokenHash = this.hashToken(refreshToken);
        const expira_em = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
        const saveResult = await this.usuariosRepository.saveRefreshToken(usuario.id, tokenHash, expira_em);
        if (saveResult.isLeft()) {
            throw new common_1.InternalServerErrorException('Erro ao gerar sessão');
        }
        return { access_token: accessToken, refresh_token: refreshToken, expires_in: expiresIn };
    }
    hashToken(token) {
        return crypto.createHash('sha256').update(token).digest('hex');
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [usuarios_repository_1.UsuariosRepository,
        jwt_1.JwtService,
        config_1.ConfigService,
        logger_service_1.LoggerService])
], AuthService);
//# sourceMappingURL=auth.service.js.map