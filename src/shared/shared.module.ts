import { Global, Module } from '@nestjs/common';
import { LoggerService } from './services/logger/logger.service';
import { RequestContextService } from './services/request-context.service';

@Global()
@Module({
    providers: [LoggerService, RequestContextService],
    exports: [LoggerService, RequestContextService],
})
export class SharedModule { }
