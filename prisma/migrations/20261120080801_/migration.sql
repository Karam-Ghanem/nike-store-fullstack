/*
  Warnings:

  - You are about to alter the column `category` on the `discountprocess` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(0))` to `VarChar(191)`.

*/
-- AlterTable
ALTER TABLE `discountprocess` MODIFY `category` VARCHAR(191) NULL;
