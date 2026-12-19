import {
    Body,
    Controller,
    Post,
} from '@nestjs/common';

import {
    ApiBody,
    ApiOperation,
    ApiResponse,
    ApiTags,
} from '@nestjs/swagger';

import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
    ) {}

    @Post('login')
    @ApiOperation({
        summary: 'Log in to an account',
    })
    @ApiBody({
        type: LoginDto,
    })
    @ApiResponse({
        status: 200,
        description: 'Successfully authenticated.',
    })
    @ApiResponse({
        status: 401,
        description: 'Invalid email or password.',
    })
    async login(@Body() dto: LoginDto) {
        return this.authService.login(dto);
    }
}
