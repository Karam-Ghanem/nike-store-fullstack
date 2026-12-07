/*
  Warnings:

  - A unique constraint covering the columns `[discountType,category]` on the table `discountProcess` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `discountProcess_discountType_category_key` ON `discountProcess`(`discountType`, `category`);
