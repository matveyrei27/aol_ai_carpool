import { Test, TestingModule } from '@nestjs/testing';
import { DriversService } from './drivers.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { RoutingService } from 'src/routing/routing.service';

describe('DriversService', () => {
  let service: DriversService;
  const routingService = { calculateRoute: jest.fn() };
  const prismaService = {
    driverTrip: { create: jest.fn() },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DriversService,
        { provide: PrismaService, useValue: prismaService },
        { provide: RoutingService, useValue: routingService },
      ],
    }).compile();

    service = module.get<DriversService>(DriversService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('calculates baseline route in time mode when creating a trip', async () => {
    routingService.calculateRoute.mockResolvedValue({
      distance: 1000,
      travelTime: 120,
      path: ['a', 'b'],
      geometry: [
        [106.65, -6.22],
        [106.66, -6.23],
      ],
    });
    prismaService.driverTrip.create.mockResolvedValue({ id: 'trip-1' });

    await service.createTrip('driver-1', {
      startLatitude: -6.22,
      startLongitude: 106.65,
      destinationLatitude: -6.23,
      destinationLongitude: 106.66,
    });

    expect(routingService.calculateRoute).toHaveBeenCalledWith(
      { latitude: -6.22, longitude: 106.65 },
      { latitude: -6.23, longitude: 106.66 },
      'time',
    );
  });
});
