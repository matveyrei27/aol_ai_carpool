import {
  Controller,
  Get,
  Param,
  Patch,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AppRole } from 'generated/prisma/enums';
import { Roles } from 'src/auth/decorator/roles.decorator';
import { MatchingService } from './matching.service';
import { JwtAuthGuard } from 'src/auth/guard/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guard/roles.guard';
import { GetRecommendationsDto } from './dto/get-recommendations.dto';

@ApiTags('Matching')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(AppRole.DRIVER)
@Controller('matching')
export class MatchingController {
  constructor(private readonly matchingService: MatchingService) {}

  @Get('trips/:tripId/recommendations')
  @ApiOperation({
    summary: 'Get passenger recommendations for a driver trip',
  })
  @ApiParam({
    name: 'tripId',
    description: "ID of the driver's trip",
  })
  @ApiQuery({
    name: 'sortBy',
    required: false,
    enum: ['distance', 'time'],
    description: 'Sort recommendations by added distance or travel time',
  })
  @ApiResponse({
    status: 200,
    description: 'Passenger recommendations retrieved successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Driver trip not found',
  })
  @ApiResponse({
    status: 400,
    description: 'Driver trip is not available',
  })
  async getRecommendations(
    @Req() req: Request & { user: { sub: string } },
    @Param('tripId') tripId: string,
    @Query() dto: GetRecommendationsDto,
  ) {
    return this.matchingService.getRecommendations(
      req.user.sub,
      tripId,
      dto.sortBy,
    );
  }

  @Patch('trips/:tripId/accept/:requestId')
  @ApiOperation({
    summary: 'Accept a passenger request for a driver trip',
  })
  @ApiParam({
    name: 'tripId',
    description: "ID of the driver's trip",
  })
  @ApiParam({
    name: 'requestId',
    description: 'ID of the passenger request',
  })
  @ApiResponse({
    status: 200,
    description: 'Passenger successfully accepted',
  })
  @ApiResponse({
    status: 400,
    description: 'Trip or passenger request is no longer available',
  })
  @ApiResponse({
    status: 404,
    description: 'Trip or passenger request not found',
  })
  async acceptPassenger(
    @Req() req: Request & { user: { sub: string } },
    @Param('tripId') tripId: string,
    @Param('requestId') requestId: string,
  ) {
    return this.matchingService.acceptPassenger(
      req.user.sub,
      tripId,
      requestId,
    );
  }
}
