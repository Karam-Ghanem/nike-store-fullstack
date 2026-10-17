/*
  Warnings:

  - You are about to drop the column `image` on the `product` table. All the data in the column will be lost.
  - You are about to drop the `productstock` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `size` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `productstock` DROP FOREIGN KEY `ProductStock_productId_fkey`;

-- DropForeignKey
ALTER TABLE `productstock` DROP FOREIGN KEY `ProductStock_sizeId_fkey`;

-- AlterTable
ALTER TABLE `product` DROP COLUMN `image`;

-- DropTable
DROP TABLE `productstock`;

-- DropTable
DROP TABLE `size`;
