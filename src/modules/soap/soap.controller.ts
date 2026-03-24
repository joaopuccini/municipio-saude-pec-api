import { Body, Controller, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { SoapService } from './soap.service';
import { CreateSoapDto, SoapResponseDto } from './soap.dto';
import { RequirePermissions } from '../../auth/decorators/permissions.decorator';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../../auth/guards/permissions.guard';
import type { JwtPayload } from '../../auth/types/jwt-payload.type';

import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('prontuario (SOAP)')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('atendimentos/:atendimento_id/soap')
export class SoapController {
    constructor(private readonly service: SoapService) { }

    @ApiOperation({ summary: 'Registra a evolução SOAP e finaliza a consulta (Médico)' })
    @RequirePermissions('prontuario.cadastrar')
    @Post()
    async create(
        @Param('atendimento_id', ParseIntPipe) atendimento_id: number,
        @CurrentUser() user: JwtPayload,
        @Body() dto: CreateSoapDto,
    ): Promise<SoapResponseDto> {
        // Garantir que atendimento_id do body seja o mesmo do param
        dto.atendimento_id = atendimento_id;
        return this.service.create(user.sub, dto);
    }

    @ApiOperation({ summary: 'Recupera o registro SOAP de um atendimento específico' })
    @RequirePermissions('prontuario.visualizar')
    @Get()
    async findByAtendimento(
        @Param('atendimento_id', ParseIntPipe) atendimento_id: number,
    ): Promise<SoapResponseDto> {
        return this.service.findByAtendimento(atendimento_id);
    }
}
