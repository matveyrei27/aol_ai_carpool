import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsOptional } from 'class-validator';

export class GetRecommendationsDto {
  @ApiPropertyOptional({
    description: 'Sort passenger recommendations by added distance or travel time',
    enum: ['distance', 'time'],
    default: 'distance',
  })
  @IsOptional()
  @IsIn(['distance', 'time'])
  sortBy?: 'distance' | 'time' = 'distance';
}