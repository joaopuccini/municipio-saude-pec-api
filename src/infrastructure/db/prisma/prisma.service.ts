import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { LoggerService } from '../../../shared/services/logger/logger.service';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
    private readonly context = 'PrismaService';

    constructor(private readonly logger: LoggerService) {
        super({
            log: ['warn', 'error'],
        });
    }

    async onModuleInit() {
        await this.$connect();
        this.logger.info('Conexão com PostgreSQL estabelecida', this.context);
    }

    async onModuleDestroy() {
        await this.$disconnect();
        this.logger.info('Conexão com PostgreSQL encerrada', this.context);
    }
}
