/*
  Warnings:

  - A unique constraint covering the columns `[couponValue]` on the table `coupon` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `coupon_couponValue_key` ON `coupon`(`couponValue`);
