import { Controller, Get, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { HistoricoService } from './historico.service';
import { HistoricoClinicoResponseDto } from './historico.dto';
import { RequirePermissions } from '../../auth/decorators/permissions.decorator';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { PermissionsGuard } from '../../auth/guards/permissions.guard';

import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('historico/timeline')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('cidadaos/:cidadao_id/historico')
export class HistoricoController {
    constructor(private readonly service: HistoricoService) { }

    @ApiOperation({ summary: 'Recupera a linha do tempo clínica consolidada do cidadão' })
    @RequirePermissions('prontuario.visualizar')
    @Get()
    async getCidadaoHistory(
        @Param('cidadao_id', ParseIntPipe) cidadao_id: number,
    ): Promise<HistoricoClinicoResponseDto> {
        return this.service.getCidadaoHistory(cidadao_id);
    }
}
