import {
    Injectable,
    UnauthorizedException,
    InternalServerErrorException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { UsuariosRepository } from '../infrastructure/repositories/usuarios/usuarios.repository';
import { LoggerService } from '../shared/services/logger/logger.service';
import { JwtPayload } from './types/jwt-payload.type';
import { AuthResponseDto, LoginDto, RefreshTokenDto } from './auth.dto';

@Injectable()
export class AuthService {
    private readonly context = 'AuthService';

    constructor(
        private readonly usuariosRepository: UsuariosRepository,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
        private readonly logger: LoggerService,
    ) { }

    async login(dto: LoginDto): Promise<AuthResponseDto> {
        this.logger.info(`Tentativa de login para: ${dto.email}`, this.context);

        const result = await this.usuariosRepository.findByEmail(dto.email);
        if (result.isLeft()) {
            throw new UnauthorizedException('Credenciais inválidas');
        }

        const usuario = result.success;

        if (!usuario.ativo) {
            throw new UnauthorizedException('Usuário inativo. Entre em contato com o administrador.');
        }

        const senhaValida = await bcrypt.compare(dto.senha, usuario.senha_hash);
        if (!senhaValida) {
            throw new UnauthorizedException('Credenciais inválidas');
        }

        const permissions = usuario.perfil.permissoes.map(
            (pp: any) => pp.permissao.slug,
        );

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

    async refresh(dto: RefreshTokenDto): Promise<AuthResponseDto> {
        this.logger.info('Requisição de refresh token', this.context);

        // Verificar assinatura do refresh token primeiro
        let payload: JwtPayload;
        try {
            payload = this.jwtService.verify(dto.refresh_token, {
                secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
            });
        } catch {
            throw new UnauthorizedException('Refresh token inválido ou expirado');
        }

        if (payload.tipo !== 'refresh') {
            throw new UnauthorizedException('Token inválido');
        }

        // Verificar se o token está no banco e não foi revogado
        const tokenHash = this.hashToken(dto.refresh_token);
        const tokenResult = await this.usuariosRepository.findRefreshToken(tokenHash);

        if (tokenResult.isLeft()) {
            throw new UnauthorizedException('Refresh token não encontrado');
        }

        const storedToken = tokenResult.success;
        if (storedToken.revogado || new Date() > storedToken.expira_em) {
            throw new UnauthorizedException('Refresh token revogado ou expirado');
        }

        // Revogar o token atual (rotação de tokens)
        await this.usuariosRepository.revokeRefreshToken(tokenHash);

        // Buscar dados frescos do usuário
        const usuarioResult = await this.usuariosRepository.findById(payload.sub);
        if (usuarioResult.isLeft()) {
            throw new UnauthorizedException('Usuário não encontrado');
        }

        const usuario = usuarioResult.success;
        const permissions = usuario.perfil.permissoes.map(
            (pp: any) => pp.permissao.slug,
        );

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

    async logout(usuarioId: number): Promise<{ message: string }> {
        this.logger.info(`Logout do usuário: ${usuarioId}`, this.context);
        await this.usuariosRepository.revokeAllUserRefreshTokens(usuarioId);
        return { message: 'Logout realizado com sucesso' };
    }

    // ─── Helpers Privados ────────────────────────────────────────

    private async generateTokenPair(
        usuario: any,
        permissions: string[],
    ): Promise<Omit<AuthResponseDto, 'usuario'>> {
        const payload: JwtPayload = {
            sub: usuario.id,
            nome: usuario.nome_completo,
            email: usuario.email,
            perfil: usuario.perfil.slug,
            ubs_id: usuario.ubs_id,
            permissions,
            tipo: 'access',
        };

        const refreshPayload: JwtPayload = { ...payload, tipo: 'refresh' };

        const secret = this.configService.get<string>('JWT_SECRET');
        const refreshSecret = this.configService.get<string>('JWT_REFRESH_SECRET');
        const expiresInStr = this.configService.get<string>('JWT_EXPIRES_IN') || '8h';
        const refreshExpiresInStr = this.configService.get<string>('JWT_REFRESH_EXPIRES_IN') || '7d';

        if (!secret || !refreshSecret) {
            throw new Error('JWT secrets não configuradas no ambiente!');
        }

        const [accessToken, refreshToken] = await Promise.all([
            this.jwtService.signAsync(payload as any, {
                secret,
                expiresIn: expiresInStr as any,
            }),
            this.jwtService.signAsync(refreshPayload as any, {
                secret: refreshSecret,
                expiresIn: refreshExpiresInStr as any,
            }),
        ]);

        const expiresIn = 8 * 60 * 60; // 8h em segundos

        // Salvar hash do refresh token no banco
        const tokenHash = this.hashToken(refreshToken);
        const expira_em = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 dias

        const saveResult = await this.usuariosRepository.saveRefreshToken(
            usuario.id,
            tokenHash,
            expira_em,
        );

        if (saveResult.isLeft()) {
            throw new InternalServerErrorException('Erro ao gerar sessão');
        }

        return { access_token: accessToken, refresh_token: refreshToken, expires_in: expiresIn };
    }


    private hashToken(token: string): string {
        return crypto.createHash('sha256').update(token).digest('hex');
    }
}
