import { ApiProperty } from '@nestjs/swagger';
import { IsLatitude, IsLongitude, IsNumber } from 'class-validator';

export class CreateTripDto {
  @ApiProperty({
    example: -6.2,
    description: 'Starting latitude',
  })
  @IsNumber()
  @IsLatitude()
  startLatitude!: number;

  @ApiProperty({
    example: 106.816666,
    description: 'Starting longitude',
  })
  @IsNumber()
  @IsLongitude()
  startLongitude!: number;

  @ApiProperty({
    example: -6.17511,
    description: 'Destination latitude',
  })
  @IsNumber()
  @IsLatitude()
  destinationLatitude!: number;

  @ApiProperty({
    example: 106.865036,
    description: 'Destination longitude',
  })
  @IsNumber()
  @IsLongitude()
  destinationLongitude!: number;
}
