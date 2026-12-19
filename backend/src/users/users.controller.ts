import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/auth/guard/jwt-auth.guard';

@Controller('users')
export class UsersController {
    constructor(
        private userService: UsersService,
    ) {}

    @Post('register')
    @ApiBody({
        type: CreateUserDto,
    })
    async register(@Body() dto: CreateUserDto) {
        return this.userService.register(dto);
    }

    
    @Get('me')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({
        summary: 'Get the currently authenticated user',
        description: 'Retrieves the profile of the user identified by the JWT.',
    })
    @ApiResponse({
        status: 200,
        description: 'Successfully retrieved user profile.',
    })
    @ApiResponse({
        status: 401,
        description: 'Missing, invalid, or expired authentication token.',
    })
    @ApiResponse({
        status: 404,
        description: 'User not found.',
    })
    async getProfile(@Req() request: any) {
        const userId = request.user.sub;

        return this.userService.getProfile(userId);
    }

}
