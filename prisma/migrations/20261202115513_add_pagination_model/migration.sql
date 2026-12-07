-- CreateTable
CREATE TABLE `pagination` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `paginationOn` VARCHAR(191) NOT NULL,
    `pageSize` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
