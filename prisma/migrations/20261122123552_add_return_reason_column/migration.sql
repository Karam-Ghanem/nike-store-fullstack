/*
  Warnings:

  - Added the required column `returnReason` to the `returnRequest` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `returnrequest` ADD COLUMN `returnReason` VARCHAR(191) NOT NULL;
