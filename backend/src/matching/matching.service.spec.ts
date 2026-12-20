import { Test, TestingModule } from '@nestjs/testing';
import { MatchingService } from './matching.service';
import { PrismaService } from 'src/prisma/prisma.service';
import { RoutingService } from 'src/routing/routing.service';

describe('MatchingService', () => {
  let service: MatchingService;

  const prismaMock = {
    driverTrip: {
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      updateMany: jest.fn(),
    },
    passengerRequest: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      updateMany: jest.fn(),
    },
    $transaction: jest.fn(),
  };

  const routingMock = {
    calculateRoute: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MatchingService,
        { provide: PrismaService, useValue: prismaMock },
        { provide: RoutingService, useValue: routingMock },
      ],
    }).compile();

    service = module.get<MatchingService>(MatchingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('defaults to time mode and returns passengerName and candidateGeometry', async () => {
    prismaMock.driverTrip.findFirst.mockResolvedValue({
      id: 'trip-1',
      driverId: 'driver-1',
      status: 'AVAILABLE',
      startLatitude: -6.22,
      startLongitude: 106.65,
      destinationLatitude: -6.23,
      destinationLongitude: 106.66,
    });
    prismaMock.passengerRequest.findMany.mockResolvedValue([
      {
        id: 'req-1',
        passengerId: 'pass-1',
        pickupLatitude: -6.221,
        pickupLongitude: 106.651,
        destinationLatitude: -6.229,
        destinationLongitude: 106.659,
        passenger: { id: 'pass-1', name: 'Alice' },
      },
    ]);

    routingMock.calculateRoute
      .mockResolvedValueOnce({
        distance: 1000,
        travelTime: 100,
        path: ['a', 'd'],
        geometry: [
          [106.65, -6.22],
          [106.66, -6.23],
        ],
      })
      .mockResolvedValueOnce({
        distance: 400,
        travelTime: 40,
        path: ['a', 'b'],
        geometry: [
          [106.65, -6.22],
          [106.651, -6.221],
        ],
      })
      .mockResolvedValueOnce({
        distance: 500,
        travelTime: 50,
        path: ['b', 'c'],
        geometry: [
          [106.651, -6.221],
          [106.659, -6.229],
        ],
      })
      .mockResolvedValueOnce({
        distance: 300,
        travelTime: 30,
        path: ['c', 'd'],
        geometry: [
          [106.659, -6.229],
          [106.66, -6.23],
        ],
      });

    const result = await service.getRecommendations('driver-1', 'trip-1');

    expect(result.sortBy).toBe('time');
    expect(result.originalGeometry).toEqual([
      [106.65, -6.22],
      [106.66, -6.23],
    ]);
    expect(result.recommendations).toHaveLength(1);
    expect(result.recommendations[0]).toMatchObject({
      requestId: 'req-1',
      passengerId: 'pass-1',
      passengerName: 'Alice',
      addedDistance: 200,
      addedTravelTime: 20,
      candidateGeometry: [
        [106.65, -6.22],
        [106.651, -6.221],
        [106.659, -6.229],
        [106.66, -6.23],
      ],
    });
  });

  it('saves combined routeGeometry on DriverTrip when accepting a passenger', async () => {
    prismaMock.driverTrip.findFirst.mockResolvedValue({
      id: 'trip-1',
      driverId: 'driver-1',
      status: 'AVAILABLE',
      startLatitude: -6.22,
      startLongitude: 106.65,
      destinationLatitude: -6.23,
      destinationLongitude: 106.66,
      originalDistance: 1000,
      originalTravelTime: 100,
    });
    prismaMock.passengerRequest.findUnique.mockResolvedValue({
      id: 'req-1',
      passengerId: 'pass-1',
      status: 'AVAILABLE',
      driverTripId: null,
      pickupLatitude: -6.221,
      pickupLongitude: 106.651,
      destinationLatitude: -6.229,
      destinationLongitude: 106.659,
    });

    routingMock.calculateRoute
      .mockResolvedValueOnce({
        distance: 400,
        travelTime: 40,
        path: ['a', 'b'],
        geometry: [
          [106.65, -6.22],
          [106.651, -6.221],
        ],
      })
      .mockResolvedValueOnce({
        distance: 500,
        travelTime: 50,
        path: ['b', 'c'],
        geometry: [
          [106.651, -6.221],
          [106.659, -6.229],
        ],
      })
      .mockResolvedValueOnce({
        distance: 300,
        travelTime: 30,
        path: ['c', 'd'],
        geometry: [
          [106.659, -6.229],
          [106.66, -6.23],
        ],
      });

    const txMock = {
      driverTrip: {
        updateMany: jest.fn().mockResolvedValue({ count: 1 }),
        findUnique: jest.fn().mockResolvedValue({ id: 'trip-1', status: 'MATCHED' }),
      },
      passengerRequest: {
        updateMany: jest.fn().mockResolvedValue({ count: 1 }),
        findUnique: jest.fn().mockResolvedValue({ id: 'req-1', status: 'MATCHED' }),
      },
    };
    prismaMock.$transaction.mockImplementation(
      (callback: (tx: typeof txMock) => unknown) => callback(txMock),
    );

    const result = await service.acceptPassenger('driver-1', 'trip-1', 'req-1');

    expect(txMock.driverTrip.updateMany).toHaveBeenCalledWith({
      where: {
        id: 'trip-1',
        driverId: 'driver-1',
        status: 'AVAILABLE',
      },
      data: {
        status: 'MATCHED',
        routeGeometry: [
          [106.65, -6.22],
          [106.651, -6.221],
          [106.659, -6.229],
          [106.66, -6.23],
        ],
      },
    });
    expect(result.combinedDistance).toBe(1200);
    expect(result.combinedTravelTime).toBe(120);
    expect(result.addedDistance).toBe(200);
    expect(result.addedTravelTime).toBe(20);
  });
});
