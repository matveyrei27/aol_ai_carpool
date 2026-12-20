import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AppRole } from 'generated/prisma/enums';
import { RolesGuard } from './roles.guard';

describe('RolesGuard', () => {
  const createContext = (roles?: AppRole[]): ExecutionContext =>
    ({
      getHandler: () => ({}),
      getClass: () => ({}),
      switchToHttp: () => ({
        getRequest: () => ({ user: roles ? { roles } : undefined }),
      }),
    }) as unknown as ExecutionContext;

  it('allows access when no roles metadata is set', () => {
    const reflector = { getAllAndOverride: jest.fn().mockReturnValue(undefined) };
    const guard = new RolesGuard(reflector as unknown as Reflector);

    expect(guard.canActivate(createContext([]))).toBe(true);
  });

  it('allows access when user has a required role', () => {
    const reflector = {
      getAllAndOverride: jest.fn().mockReturnValue([AppRole.DRIVER]),
    };
    const guard = new RolesGuard(reflector as unknown as Reflector);

    expect(
      guard.canActivate(createContext([AppRole.DRIVER, AppRole.PASSENGER])),
    ).toBe(true);
  });

  it('throws ForbiddenException when user lacks required role', () => {
    const reflector = {
      getAllAndOverride: jest.fn().mockReturnValue([AppRole.DRIVER]),
    };
    const guard = new RolesGuard(reflector as unknown as Reflector);

    expect(() => guard.canActivate(createContext([AppRole.PASSENGER]))).toThrow(
      ForbiddenException,
    );
  });

  it('throws ForbiddenException when user roles are missing', () => {
    const reflector = {
      getAllAndOverride: jest.fn().mockReturnValue([AppRole.PASSENGER]),
    };
    const guard = new RolesGuard(reflector as unknown as Reflector);

    expect(() => guard.canActivate(createContext())).toThrow(ForbiddenException);
  });
});
