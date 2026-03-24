import { AuthService } from './auth.service';
import { AuthResponseDto, LoginDto, RefreshTokenDto } from './auth.dto';
import type { JwtPayload } from './types/jwt-payload.type';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(dto: LoginDto): Promise<AuthResponseDto>;
    refresh(dto: RefreshTokenDto): Promise<AuthResponseDto>;
    logout(user: JwtPayload): Promise<{
        message: string;
    }>;
}
