import { Body, Controller, Get, Post, Param, ParseIntPipe, Query, UseGuards } from '@nestjs/common';
import { AtendimentoService } from './atendimento.service';
import { AtendimentoResponseDto, CreateAtendimentoDto, TriagemDto } from './atendimento.dto';
import { RequirePermissions } from '../../auth/decorators/permissions.decorator';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../../auth/guards/permissions.guard';
import type { JwtPayload } from '../../auth/types/jwt-payload.type';

import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('atendimentos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('atendimentos')
export class AtendimentoController {
    constructor(private readonly service: AtendimentoService) { }

    @ApiOperation({ summary: 'Abre um novo atendimento (Recepção)' })
    @RequirePermissions('atendimento.cadastrar')
    @Post()
    async create(@Body() dto: CreateAtendimentoDto): Promise<AtendimentoResponseDto> {
        return this.service.create(dto);
    }

    @ApiOperation({ summary: 'Lista a fila de espera (Triagem ou Consultório) de uma unidade' })
    @RequirePermissions('atendimento.visualizar')
    @Get('fila/:ubs_id')
    async getWaitlist(@Param('ubs_id', ParseIntPipe) ubs_id: number): Promise<AtendimentoResponseDto[]> {
        return this.service.listWaitlist(ubs_id);
    }

    @ApiOperation({ summary: 'Registra sinais vitais e classificação de risco (Triagem)' })
    @RequirePermissions('triagem.registrar')
    @Post('triagem')
    async saveTriagem(
        @CurrentUser() user: JwtPayload,
        @Body() dto: TriagemDto,
    ): Promise<AtendimentoResponseDto> {
        return this.service.saveTriagem(user.sub, dto);
    }

    @RequirePermissions('atendimento.visualizar')
    @Get(':id')
    async findById(@Param('id', ParseIntPipe) id: number): Promise<AtendimentoResponseDto> {
        // Implementar método findById no serviço se necessário futuramente
        // Por enquanto usamos apenas o necessário para o fluxo de triagem.
        return this.service.findById(id);
    }
}
