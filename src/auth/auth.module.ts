import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './strategies/jwt.strategy';
import { UsuariosRepository } from '../infrastructure/repositories/usuarios/usuarios.repository';

@Module({
    imports: [
        PassportModule.register({ defaultStrategy: 'jwt' }),
        JwtModule.register({}), // Configurado dinamicamente no AuthService via ConfigService
    ],
    controllers: [AuthController],
    providers: [AuthService, JwtStrategy, UsuariosRepository],
    exports: [AuthService, JwtStrategy, PassportModule],
})
export class AuthModule { }
