-- DropIndex
DROP INDEX `product_category_gender_idx` ON `product`;

-- AlterTable
ALTER TABLE `product` ALTER COLUMN `updatedAt` DROP DEFAULT,
    ALTER COLUMN `archivedAt` DROP DEFAULT;

-- CreateIndex
CREATE INDEX `product_isArchived_category_gender_createdAt_idx` ON `product`(`isArchived`, `category`, `gender`, `createdAt`);
