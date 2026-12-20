import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { JwtAuthGuard } from './guard/jwt-auth.guard';
import { RolesGuard } from './guard/roles.guard';

@Module({
  imports: [
    PrismaModule,
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.getOrThrow<string> ('JWT_SECRET'),
        signOptions: { expiresIn: '1h', },
      })
    }),
  ],
  exports: [AuthService, JwtModule, JwtAuthGuard, RolesGuard],
  providers: [AuthService, JwtAuthGuard, RolesGuard],
  controllers: [AuthController]
})
export class AuthModule {}
