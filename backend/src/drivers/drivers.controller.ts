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
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AppRole } from 'generated/prisma/enums';
import { Roles } from 'src/auth/decorator/roles.decorator';
import { JwtAuthGuard } from 'src/auth/guard/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guard/roles.guard';
import { DriversService } from './drivers.service';
import { CreateTripDto } from './dto/create-trip.dto';

@ApiTags('Driver')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(AppRole.DRIVER)
@ApiBearerAuth()
@Controller('drivers')
export class DriversController {
  constructor(private readonly driversService: DriversService) {}

  @Post('trips')
  @ApiOperation({
    summary: 'Create a driver trip',
    description: 'Creates a trip and calculates its baseline route.',
  })
  @ApiBody({ type: CreateTripDto })
  @ApiResponse({
    status: 201,
    description: 'Driver trip successfully created.',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid coordinates or route calculation failed.',
  })
  @ApiResponse({
    status: 401,
    description: 'Authentication required.',
  })
  async createTrip(@Req() request: any, @Body() dto: CreateTripDto) {
    const driverId = request.user.sub;

    return this.driversService.createTrip(driverId, dto);
  }

  @Get('trips')
  @ApiOperation({
    summary: 'Get all trips belonging to the authenticated driver',
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved driver trips.',
  })
  @ApiResponse({
    status: 401,
    description: 'Authentication required.',
  })
  async getMyTrips(@Req() request: any) {
    const driverId = request.user.sub;

    return this.driversService.getMyTrips(driverId);
  }

  @Get('trips/:id')
  @ApiOperation({
    summary: 'Get a specific driver trip',
  })
  @ApiParam({
    name: 'id',
    description: 'Driver trip ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Trip successfully retrieved.',
  })
  @ApiResponse({
    status: 404,
    description: 'Trip not found.',
  })
  @ApiResponse({
    status: 401,
    description: 'Authentication required.',
  })
  async getTripById(@Req() request: any, @Param('id') tripId: string) {
    const driverId = request.user.sub;

    return this.driversService.getTripById(driverId, tripId);
  }

  @Patch('trips/:id/cancel')
  @ApiOperation({
    summary: 'Cancel a driver trip',
  })
  @ApiParam({
    name: 'id',
    description: 'Driver trip ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Trip successfully cancelled.',
  })
  @ApiResponse({
    status: 400,
    description: 'Trip cannot be cancelled in its current status.',
  })
  @ApiResponse({
    status: 404,
    description: 'Trip not found.',
  })
  @ApiResponse({
    status: 401,
    description: 'Authentication required.',
  })
  async cancelTrip(@Req() request: any, @Param('id') tripId: string) {
    const driverId = request.user.sub;

    return this.driversService.cancelTrip(driverId, tripId);
  }

  @Patch('trips/:id/start')
  @ApiOperation({
    summary: 'Start a matched driver trip',
  })
  @ApiParam({
    name: 'id',
    description: 'Driver trip ID',
  })
  async startTrip(@Req() req: any, @Param('id') tripId: string) {
    const driverId = req.user.sub;

    return this.driversService.startTrip(driverId, tripId);
  }

  @Patch('trips/:id/complete')
  @ApiOperation({
    summary: 'Complete an ongoing driver trip',
  })
  @ApiParam({
    name: 'id',
    description: 'Driver trip ID',
  })
  async completeTrip(@Req() req: any, @Param('id') tripId: string) {
    const driverId = req.user.sub;

    return this.driversService.completeTrip(driverId, tripId);
  }
}
