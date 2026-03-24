import { Module } from '@nestjs/common';
import { SoapController } from './soap.controller';
import { SoapService } from './soap.service';
import { SoapRepository } from '../../infrastructure/repositories/soap/soap.repository';
import { AtendimentoModule } from '../atendimento/atendimento.module';

@Module({
    imports: [AtendimentoModule],
    controllers: [SoapController],
    providers: [SoapService, SoapRepository],
    exports: [SoapService],
})
export class SoapModule { }
