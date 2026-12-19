import { Module } from '@nestjs/common';

import { MatchingController } from './matching.controller';
import { MatchingService } from './matching.service';

import { PrismaModule } from '../prisma/prisma.module';
import { RoutingModule } from '../routing/routing.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [PrismaModule, RoutingModule, AuthModule],
  controllers: [MatchingController],
  providers: [MatchingService],
  exports: [MatchingService],
})
export class MatchingModule {}
