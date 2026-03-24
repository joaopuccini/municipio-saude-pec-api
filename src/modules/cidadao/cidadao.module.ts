import { Module } from '@nestjs/common';
import { CidadaoController } from './cidadao.controller';
import { CidadaoService } from './cidadao.service';
import { CidadaoRepository } from '../../infrastructure/repositories/cidadao/cidadao.repository';

@Module({
    controllers: [CidadaoController],
    providers: [CidadaoService, CidadaoRepository],
    exports: [CidadaoService],
})
export class CidadaoModule { }
