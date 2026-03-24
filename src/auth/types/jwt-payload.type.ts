export interface JwtPayload {
    sub: number;          // usuario.id
    nome: string;         // nome_completo
    email: string;
    perfil: string;       // slug do perfil ex: "MEDICO"
    ubs_id: number | null;
    permissions: string[]; // ex: ["prontuario.visualizar", "triagem.registrar"]
    tipo: 'access' | 'refresh';
}
