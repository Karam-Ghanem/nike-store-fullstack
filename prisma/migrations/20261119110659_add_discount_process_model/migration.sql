-- AlterTable
ALTER TABLE `product` ADD COLUMN `discountProcessId` INTEGER NULL,
    ADD COLUMN `isDiscounted` BOOLEAN NULL DEFAULT false,
    ADD COLUMN `oldPrice` FLOAT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE `discountProcess` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `discountType` VARCHAR(191) NOT NULL,
    `discountPercentage` FLOAT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `product` ADD CONSTRAINT `product_discountProcessId_fkey` FOREIGN KEY (`discountProcessId`) REFERENCES `discountProcess`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
