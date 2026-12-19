-- CreateTable
CREATE TABLE `PassengerRequest` (
    `id` VARCHAR(191) NOT NULL,
    `passengerId` VARCHAR(191) NOT NULL,
    `pickupLatitude` DOUBLE NOT NULL,
    `pickupLongitude` DOUBLE NOT NULL,
    `destinationLatitude` DOUBLE NOT NULL,
    `destinationLongitude` DOUBLE NOT NULL,
    `status` ENUM('AVAILABLE', 'MATCHED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'AVAILABLE',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `PassengerRequest_passengerId_idx`(`passengerId`),
    INDEX `PassengerRequest_status_idx`(`status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `PassengerRequest` ADD CONSTRAINT `PassengerRequest_passengerId_fkey` FOREIGN KEY (`passengerId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
