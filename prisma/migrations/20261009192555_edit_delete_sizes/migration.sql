-- DropForeignKey
ALTER TABLE `productstock` DROP FOREIGN KEY `ProductStock_sizeId_fkey`;

-- AddForeignKey
ALTER TABLE `productstock` ADD CONSTRAINT `ProductStock_sizeId_fkey` FOREIGN KEY (`sizeId`) REFERENCES `size`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
