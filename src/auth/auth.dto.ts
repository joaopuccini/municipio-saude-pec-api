import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginDto {
    @IsNotEmpty({ message: 'Email é obrigatório' })
    @IsEmail({}, { message: 'Email inválido' })
    email: string;

    @IsNotEmpty({ message: 'Senha é obrigatória' })
    @IsString()
    @MinLength(6, { message: 'Senha deve ter no mínimo 6 caracteres' })
    senha: string;
}

export class RefreshTokenDto {
    @IsNotEmpty({ message: 'Refresh token é obrigatório' })
    @IsString()
    refresh_token: string;
}

// ─── Response DTOs (snake_case) ───────────────────────────────

export class AuthResponseDto {
    access_token: string;
    refresh_token: string;
    expires_in: number;
    usuario: UsuarioAuthDto;
}

export class UsuarioAuthDto {
    id: number;
    nome_completo: string;
    email: string;
    perfil: string;
    ubs_id: number | null;
    permissions: string[];
}
