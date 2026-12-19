-- AlterTable
ALTER TABLE `DriverTrip` ADD COLUMN `passengerRequestId` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `DriverTrip` ADD CONSTRAINT `DriverTrip_passengerRequestId_fkey` FOREIGN KEY (`passengerRequestId`) REFERENCES `PassengerRequest`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
