/*
  Warnings:

  - A unique constraint covering the columns `[paginationOn]` on the table `pagination` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `pagination_paginationOn_key` ON `pagination`(`paginationOn`);
