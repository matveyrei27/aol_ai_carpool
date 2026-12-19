import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt'
import { AppRole } from 'generated/prisma/enums';

@Injectable()
export class UsersService {

    constructor(
        private prisma: PrismaService,
    ) {}

    async register(dto: CreateUserDto) {
        const email = dto.email.trim().toLowerCase();

        const passwordHash = await bcrypt.hash(dto.password, 12);

        try {
            const user = await this.prisma.user.create({
                data: {
                    name: dto.name.trim(),
                    email,
                    passwordHash,

                    roles: {
                        create: dto.roles.map((role) => ({
                            role: role as AppRole,
                        })),
                    },
                },

                // Never return the password hash.
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true,
                    createdAt: true,

                    roles: {
                        select: {
                            role: true,
                        },
                    },
                },
            });

            return user;

        } catch (error) {
            // Prisma error P2002 = unique constraint violation.
            if (
                typeof error === 'object' &&
                error !== null &&
                'code' in error &&
                error.code === 'P2002'
            ) {
                throw new ConflictException(
                    'Email or phone number is already registered.',
                );
            }

            throw error;
        }
    }


async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
        where: {
            id: userId,
        },
        select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            createdAt: true,
            updatedAt: true,
            roles: {
                select: {
                    role: true,
                },
            },
        },
    });

    if (!user) {
        throw new NotFoundException('User not found');
    }

    return {
        ...user,
        roles: user.roles.map((userRole) => userRole.role),
    };
}

}
