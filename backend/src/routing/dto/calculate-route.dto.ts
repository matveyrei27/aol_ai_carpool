import {
  IsNumber,
  Min,
  Max,
  IsOptional,
  IsIn
} from 'class-validator';

export class CalculateRouteDto {
  @IsNumber()
  @Min(-90)
  @Max(90)
  startLatitude: number;

  @IsNumber()
  @Min(-180)
  @Max(180)
  startLongitude: number;

  @IsNumber()
  @Min(-90)
  @Max(90)
  destinationLatitude: number;

  @IsNumber()
  @Min(-180)
  @Max(180)
  destinationLongitude: number;

  @IsOptional()
  @IsIn(['distance', 'time'])
  mode?: 'distance' | 'time';
}