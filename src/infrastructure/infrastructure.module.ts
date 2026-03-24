import { Global, Module } from '@nestjs/common';
import { PrismaService } from './db/prisma/prisma.service';

@Global()
@Module({
    providers: [PrismaService],
    exports: [PrismaService],
})
export class InfrastructureModule { }
