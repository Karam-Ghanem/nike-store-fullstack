/*
  Warnings:

  - The values [CANCELLED] on the enum `returnRequest_requestStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterTable
ALTER TABLE `returnrequest` MODIFY `requestStatus` ENUM('PENDING', 'REJECTED', 'APPROVED') NOT NULL;
