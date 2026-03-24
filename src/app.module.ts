import { Module } from '@nestjs/common';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { SharedModule } from './shared/shared.module';
import { InfrastructureModule } from './infrastructure/infrastructure.module';
import { AuthModule } from './auth/auth.module';
import { CidadaoModule } from './modules/cidadao/cidadao.module';
import { AtendimentoModule } from './modules/atendimento/atendimento.module';
import { SoapModule } from './modules/soap/soap.module';
import { HistoricoModule } from './modules/historico/historico.module';
import { DocumentoModule } from './modules/documento/documento.module';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';
import { PermissionsGuard } from './auth/guards/permissions.guard';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    SharedModule,
    InfrastructureModule,
    AuthModule,
    CidadaoModule,
    AtendimentoModule,
    SoapModule,
    HistoricoModule,
    DocumentoModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    // Logging de todas as requisições
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
    // Tratamento centralizado de erros
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilter,
    },
    // JWT + Permissões globais (com suporte ao @Public())
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: PermissionsGuard,
    },
  ],
})
export class AppModule { }
