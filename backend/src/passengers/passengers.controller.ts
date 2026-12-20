import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { Request } from 'express';

import { AppRole } from 'generated/prisma/enums';
import { Roles } from 'src/auth/decorator/roles.decorator';
import { PassengersService } from './passengers.service';
import { CreateRequestDto } from './dto/create-request.dto';
import { JwtAuthGuard } from 'src/auth/guard/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guard/roles.guard';

@ApiTags('Passengers')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(AppRole.PASSENGER)
@Controller('passengers')
export class PassengersController {
  constructor(private readonly passengersService: PassengersService) {}

  @Post('requests')
  @ApiOperation({
    summary: 'Create a passenger ride request',
  })
  @ApiResponse({
    status: 201,
    description: 'Passenger request successfully created',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
  })
  async createRequest(
    @Req() req: Request & { user: { sub: string } },
    @Body() dto: CreateRequestDto,
  ) {
    return this.passengersService.createRequest(req.user.sub, dto);
  }

  @Get('requests')
  @ApiOperation({
    summary: 'Get all requests belonging to the passenger',
  })
  @ApiResponse({
    status: 200,
    description: 'Passenger requests retrieved successfully',
  })
  async getMyRequests(@Req() req: Request & { user: { sub: string } }) {
    return this.passengersService.getMyRequests(req.user.sub);
  }

  @Get('requests/:id')
  @ApiOperation({
    summary: 'Get a specific passenger request',
  })
  @ApiResponse({
    status: 200,
    description: 'Passenger request retrieved successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Passenger request not found',
  })
  async getRequestById(
    @Req() req: Request & { user: { sub: string } },
    @Param('id') id: string,
  ) {
    return this.passengersService.getRequestById(req.user.sub, id);
  }

  @Patch('requests/:id/cancel')
  @ApiOperation({
    summary: 'Cancel an available passenger request',
  })
  @ApiResponse({
    status: 200,
    description: 'Passenger request cancelled successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Request cannot be cancelled in its current status',
  })
  @ApiResponse({
    status: 404,
    description: 'Passenger request not found',
  })
  async cancelRequest(
    @Req() req: Request & { user: { sub: string } },
    @Param('id') id: string,
  ) {
    return this.passengersService.cancelRequest(req.user.sub, id);
  }
}
