import { ApiProperty } from '@nestjs/swagger';
import { IsLatitude, IsLongitude } from 'class-validator';

export class CreateRequestDto {
  @ApiProperty({
    example: -6.2,
    description: 'Passenger pickup latitude',
  })
  @IsLatitude()
  pickupLatitude: number;

  @ApiProperty({
    example: 106.816666,
    description: 'Passenger pickup longitude',
  })
  @IsLongitude()
  pickupLongitude: number;

  @ApiProperty({
    example: -6.17511,
    description: 'Passenger destination latitude',
  })
  @IsLatitude()
  destinationLatitude: number;

  @ApiProperty({
    example: 106.827153,
    description: 'Passenger destination longitude',
  })
  @IsLongitude()
  destinationLongitude: number;
}
