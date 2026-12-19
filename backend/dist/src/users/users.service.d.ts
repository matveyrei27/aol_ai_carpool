import { PrismaService } from "../prisma/prisma.service";
import { CreateUserDto } from './dto/create-user.dto';
import { AppRole } from "../../generated/prisma/enums";
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    register(dto: CreateUserDto): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        email: string;
        phone: string | null;
        roles: {
            role: AppRole;
        }[];
    }>;
    getProfile(userId: string): Promise<{
        roles: AppRole[];
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        email: string;
        phone: string | null;
    }>;
}
