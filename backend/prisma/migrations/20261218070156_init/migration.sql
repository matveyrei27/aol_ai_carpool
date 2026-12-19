-- CreateTable
CREATE TABLE `DriverTrip` (
    `id` VARCHAR(191) NOT NULL,
    `driverId` VARCHAR(191) NOT NULL,
    `startLatitude` DOUBLE NOT NULL,
    `startLongitude` DOUBLE NOT NULL,
    `destinationLatitude` DOUBLE NOT NULL,
    `destinationLongitude` DOUBLE NOT NULL,
    `originalDistance` DOUBLE NOT NULL,
    `originalTravelTime` DOUBLE NOT NULL,
    `routeGeometry` JSON NOT NULL,
    `status` ENUM('AVAILABLE', 'MATCHED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'AVAILABLE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `DriverTrip_driverId_idx`(`driverId`),
    INDEX `DriverTrip_status_idx`(`status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
