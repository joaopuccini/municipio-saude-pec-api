export interface JwtPayload {
    sub: number;
    nome: string;
    email: string;
    perfil: string;
    ubs_id: number | null;
    permissions: string[];
    tipo: 'access' | 'refresh';
}
