import { Module } from '@nestjs/common';
import { DocumentoController } from './documento.controller';
import { DocumentoService } from './documento.service';
import { DocumentoRepository } from '../../infrastructure/repositories/documento/documento.repository';

@Module({
    controllers: [DocumentoController],
    providers: [DocumentoService, DocumentoRepository],
    exports: [DocumentoService],
})
export class DocumentoModule { }
