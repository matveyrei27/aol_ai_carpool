
import {
    ApiProperty,
} from '@nestjs/swagger';

import {
    ArrayMinSize,
    ArrayUnique,
    IsArray,
    IsEmail,
    IsIn,
    IsString,
    MinLength,
} from 'class-validator';

export class CreateUserDto {

    @ApiProperty({
        description: 'Full name of the user',
        example: 'John Doe',
        minLength: 2,
    })
    @IsString()
    @MinLength(2)
    name: string;

    @ApiProperty({
        description: 'User email address',
        example: 'john@example.com',
    })
    @IsEmail()
    email: string;

    @ApiProperty({
        description: 'User password (minimum 8 characters)',
        example: 'password123',
        minLength: 8,
    })
    @IsString()
    @MinLength(8)
    password: string;

    @ApiProperty({
        description: 'Roles assigned to the user',
        example: ['DRIVER', 'PASSENGER'],
        enum: ['DRIVER', 'PASSENGER'],
        isArray: true,
    })
    @IsArray()
    @ArrayMinSize(1)
    @ArrayUnique()
    @IsIn(['DRIVER', 'PASSENGER'], { each: true })
    roles: string[];
}
