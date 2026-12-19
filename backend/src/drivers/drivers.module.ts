import { Module } from '@nestjs/common';
import { DriversService } from './drivers.service';
import { DriversController } from './drivers.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { RoutingModule } from 'src/routing/routing.module';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [PrismaModule, RoutingModule, AuthModule],
  providers: [DriversService],
  controllers: [DriversController],
  exports: [DriversService],
})
export class DriversModule {}
