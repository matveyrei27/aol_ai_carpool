/*
  Warnings:

  - You are about to drop the column `userId` on the `DriverTrip` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `DriverTrip` DROP FOREIGN KEY `DriverTrip_userId_fkey`;

-- DropIndex
DROP INDEX `DriverTrip_userId_fkey` ON `DriverTrip`;

-- AlterTable
ALTER TABLE `DriverTrip` DROP COLUMN `userId`;

-- AddForeignKey
ALTER TABLE `DriverTrip` ADD CONSTRAINT `DriverTrip_driverId_fkey` FOREIGN KEY (`driverId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
