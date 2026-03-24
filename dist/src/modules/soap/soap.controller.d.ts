import { SoapService } from './soap.service';
import { CreateSoapDto, SoapResponseDto } from './soap.dto';
import type { JwtPayload } from '../../auth/types/jwt-payload.type';
export declare class SoapController {
    private readonly service;
    constructor(service: SoapService);
    create(atendimento_id: number, user: JwtPayload, dto: CreateSoapDto): Promise<SoapResponseDto>;
    findByAtendimento(atendimento_id: number): Promise<SoapResponseDto>;
}
