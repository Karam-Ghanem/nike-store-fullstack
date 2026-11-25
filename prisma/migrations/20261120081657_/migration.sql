/*
  Warnings:

  - Made the column `category` on table `discountprocess` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `discountprocess` MODIFY `category` VARCHAR(191) NOT NULL;
