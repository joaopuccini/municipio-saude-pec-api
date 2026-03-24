import { Body, Controller, Get, Param, ParseIntPipe, Post, Patch, Query, UseGuards } from '@nestjs/common';
import { CidadaoService } from './cidadao.service';
import { CidadaoResponseDto, CreateCidadaoDto, UpdateCidadaoDto } from './cidadao.dto';
import { RequirePermissions } from '../../auth/decorators/permissions.decorator';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../../auth/guards/permissions.guard';

import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('cidadaos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('cidadaos')
export class CidadaoController {
    constructor(private readonly service: CidadaoService) { }

    @ApiOperation({ summary: 'Cadastra um novo cidadão na rede municipal' })
    @RequirePermissions('cidadao.cadastrar')
    @Post()
    async create(@Body() dto: CreateCidadaoDto): Promise<CidadaoResponseDto> {
        return this.service.create(dto);
    }

    @ApiOperation({ summary: 'Lista cidadãos com filtros de busca e paginação' })
    @RequirePermissions('cidadao.visualizar')
    @Get()
    async list(
        @Query('search') search?: string,
        @Query('page') page: string = '1',
        @Query('limit') limit: string = '10',
    ) {
        return this.service.list(search, parseInt(page), parseInt(limit));
    }

    @ApiOperation({ summary: 'Busca detalhes de um cidadão pelo ID interno' })
    @RequirePermissions('cidadao.visualizar')
    @Get(':id')
    async findById(@Param('id', ParseIntPipe) id: number): Promise<CidadaoResponseDto> {
        return this.service.findById(id);
    }

    @ApiOperation({ summary: 'Busca rápida de cidadão por CPF ou CNS' })
    @RequirePermissions('cidadao.visualizar')
    @Get('search/:query')
    async findByCpfOrCns(@Param('query') query: string): Promise<CidadaoResponseDto> {
        return this.service.findByCpfOrCns(query);
    }

    @ApiOperation({ summary: 'Atualiza dados cadastrais de um cidadão' })
    @RequirePermissions('cidadao.editar')
    @Patch(':id')
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateCidadaoDto,
    ): Promise<CidadaoResponseDto> {
        return this.service.update(id, dto);
    }
}
