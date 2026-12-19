import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RoutingService } from './routing/routing.service';
import { RoutingModule } from './routing/routing.module';
import { DriversModule } from './drivers/drivers.module';
import { PassengersModule } from './passengers/passengers.module';
import { MatchingModule } from './matching/matching.module';
import { PrismaModule } from './prisma/prisma.module';
import { DriversService } from './drivers/drivers.service';
import { UsersModule } from './users/users.module';
import { DriversController } from './drivers/drivers.controller';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    RoutingModule,
    DriversModule,
    PassengersModule,
    MatchingModule,
    PrismaModule,
    UsersModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AuthModule,
  ],
  controllers: [AppController, DriversController],
  providers: [AppService, DriversService],
})
export class AppModule {}
