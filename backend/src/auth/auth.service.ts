import {
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly jwtService: JwtService,
    ) {}

    async login(dto: LoginDto) {
        const email = dto.email.trim().toLowerCase();

        // Find the user and their roles.
        const user = await this.prisma.user.findUnique({
            where: { email },
            include: {
                roles: {
                    select: {
                        role: true,
                    },
                },
            },
        });

        // Reject nonexistent accounts.
        if (!user) {
            throw new UnauthorizedException(
                'Invalid email or password',
            );
        }

        // Compare submitted password with stored hash.
        const passwordValid = await bcrypt.compare(
            dto.password,
            user.passwordHash,
        );

        if (!passwordValid) {
            throw new UnauthorizedException(
                'Invalid email or password',
            );
        }

        // Extract user roles.
        const roles = user.roles.map(
            (userRole) => userRole.role,
        );

        // Generate JWT payload.
        const payload = {
            sub: user.id,
            email: user.email,
            roles,
        };

        const accessToken = await this.jwtService.signAsync(
            payload,
        );

        return {
            accessToken,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                roles,
            },
        };
    }
}
