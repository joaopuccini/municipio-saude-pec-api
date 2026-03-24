import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UsuariosRepository } from '../infrastructure/repositories/usuarios/usuarios.repository';
import { LoggerService } from '../shared/services/logger/logger.service';
import { AuthResponseDto, LoginDto, RefreshTokenDto } from './auth.dto';
export declare class AuthService {
    private readonly usuariosRepository;
    private readonly jwtService;
    private readonly configService;
    private readonly logger;
    private readonly context;
    constructor(usuariosRepository: UsuariosRepository, jwtService: JwtService, configService: ConfigService, logger: LoggerService);
    login(dto: LoginDto): Promise<AuthResponseDto>;
    refresh(dto: RefreshTokenDto): Promise<AuthResponseDto>;
    logout(usuarioId: number): Promise<{
        message: string;
    }>;
    private generateTokenPair;
    private hashToken;
}
