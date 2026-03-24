export declare class LoginDto {
    email: string;
    senha: string;
}
export declare class RefreshTokenDto {
    refresh_token: string;
}
export declare class AuthResponseDto {
    access_token: string;
    refresh_token: string;
    expires_in: number;
    usuario: UsuarioAuthDto;
}
export declare class UsuarioAuthDto {
    id: number;
    nome_completo: string;
    email: string;
    perfil: string;
    ubs_id: number | null;
    permissions: string[];
}
