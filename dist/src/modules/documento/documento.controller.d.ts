import { DocumentoService } from './documento.service';
import { CreateDocumentoDto, DocumentoResponseDto } from './documento.dto';
import type { JwtPayload } from '../../auth/types/jwt-payload.type';
export declare class DocumentoController {
    private readonly service;
    constructor(service: DocumentoService);
    create(atendimento_id: number, user: JwtPayload, dto: CreateDocumentoDto): Promise<DocumentoResponseDto>;
    findByAtendimento(atendimento_id: number): Promise<DocumentoResponseDto[]>;
    findById(documento_id: number): Promise<DocumentoResponseDto>;
}
