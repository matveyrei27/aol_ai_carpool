import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
export declare class UsersController {
    private userService;
    constructor(userService: UsersService);
    register(dto: CreateUserDto): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        email: string;
        phone: string | null;
        roles: {
            role: import("../../generated/prisma/enums").AppRole;
        }[];
    }>;
    getProfile(request: any): Promise<{
        roles: import("../../generated/prisma/enums").AppRole[];
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        email: string;
        phone: string | null;
    }>;
}
