import { Body, Controller, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { DocumentoService } from './documento.service';
import { CreateDocumentoDto, DocumentoResponseDto } from './documento.dto';
import { RequirePermissions } from '../../auth/decorators/permissions.decorator';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../../auth/guards/permissions.guard';
import type { JwtPayload } from '../../auth/types/jwt-payload.type';

import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('documentos/atestados')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('atendimentos/:atendimento_id/documentos')
export class DocumentoController {
    constructor(private readonly service: DocumentoService) { }

    @ApiOperation({ summary: 'Emite um novo documento clínico (Atestado/Laudo) para o atendimento' })
    @RequirePermissions('prontuario.cadastrar')
    @Post()
    async create(
        @Param('atendimento_id', ParseIntPipe) atendimento_id: number,
        @CurrentUser() user: JwtPayload,
        @Body() dto: CreateDocumentoDto,
    ): Promise<DocumentoResponseDto> {
        // Garantir que atendimento_id do body seja o mesmo do param
        dto.atendimento_id = atendimento_id;
        return this.service.create(user.sub, dto);
    }

    @ApiOperation({ summary: 'Lista todos os documentos emitidos durante um atendimento' })
    @RequirePermissions('prontuario.visualizar')
    @Get()
    async findByAtendimento(
        @Param('atendimento_id', ParseIntPipe) atendimento_id: number,
    ): Promise<DocumentoResponseDto[]> {
        return this.service.findByAtendimento(atendimento_id);
    }

    @ApiOperation({ summary: 'Busca detalhes de um documento emitido pelo ID único' })
    @RequirePermissions('prontuario.visualizar')
    @Get(':documento_id')
    async findById(
        @Param('documento_id', ParseIntPipe) documento_id: number,
    ): Promise<DocumentoResponseDto> {
        return this.service.findById(documento_id);
    }
}
