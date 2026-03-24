import { Module } from '@nestjs/common';
import { AtendimentoController } from './atendimento.controller';
import { AtendimentoService } from './atendimento.service';
import { AtendimentoRepository } from '../../infrastructure/repositories/atendimento/atendimento.repository';
import { TriagemRepository } from '../../infrastructure/repositories/triagem/triagem.repository';

@Module({
    controllers: [AtendimentoController],
    providers: [AtendimentoService, AtendimentoRepository, TriagemRepository],
    exports: [AtendimentoService, AtendimentoRepository],
})
export class AtendimentoModule { }
