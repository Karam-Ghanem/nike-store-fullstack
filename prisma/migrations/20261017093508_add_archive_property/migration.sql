-- AlterTable
ALTER TABLE `product` ADD COLUMN `archivedAt` DATETIME(3) NULL,
    ADD COLUMN `isArchived` BOOLEAN NULL DEFAULT false;
