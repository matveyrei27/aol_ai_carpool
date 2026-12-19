import { Module } from '@nestjs/common';
import { RoutingService } from './routing.service';
import { AstarService } from './astar.service';
import { RoutingController } from './routing.controller';

@Module({
  controllers: [RoutingController],
  providers: [RoutingService, AstarService],
  exports: [RoutingService],
})
export class RoutingModule {}
