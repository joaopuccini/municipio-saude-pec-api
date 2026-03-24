import { Module } from '@nestjs/common';
import { HistoricoController } from './historico.controller';
import { HistoricoService } from './historico.service';
import { HistoricoRepository } from '../../infrastructure/repositories/historico/historico.repository';

@Module({
    controllers: [HistoricoController],
    providers: [HistoricoService, HistoricoRepository],
    exports: [HistoricoService],
})
export class HistoricoModule { }
