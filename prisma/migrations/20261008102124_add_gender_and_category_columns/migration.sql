-- AlterTable
ALTER TABLE `product` ADD COLUMN `category` ENUM('Lifestyle', 'Running', 'Basketball', 'TrainingGym', 'FootballSoccer', 'Skateboarding', 'Tennis') NOT NULL DEFAULT 'Lifestyle',
    ADD COLUMN `gender` ENUM('Kids', 'Women', 'Men') NOT NULL DEFAULT 'Men';
