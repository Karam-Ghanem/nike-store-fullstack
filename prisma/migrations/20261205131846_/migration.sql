-- AddForeignKey
ALTER TABLE `User` ADD CONSTRAINT `User_activeCouponId_fkey` FOREIGN KEY (`activeCouponId`) REFERENCES `coupon`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
