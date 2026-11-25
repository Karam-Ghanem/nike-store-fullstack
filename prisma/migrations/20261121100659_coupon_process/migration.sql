-- AlterTable
ALTER TABLE `coupon` ADD COLUMN `discountedPercentage` INTEGER NOT NULL DEFAULT 1,
    ADD COLUMN `userId` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `product` ADD COLUMN `priceAfterCoupon` DOUBLE NULL;

-- AlterTable
ALTER TABLE `user` ADD COLUMN `isUsedCoupon` BOOLEAN NULL DEFAULT false;

-- AddForeignKey
ALTER TABLE `coupon` ADD CONSTRAINT `coupon_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
