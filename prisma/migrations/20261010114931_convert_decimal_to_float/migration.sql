/*
  Warnings:

  - You are about to alter the column `price` on the `product` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Float`.
  - Made the column `image` on table `product` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `product` MODIFY `price` FLOAT NOT NULL,
    MODIFY `image` VARCHAR(255) NOT NULL;
