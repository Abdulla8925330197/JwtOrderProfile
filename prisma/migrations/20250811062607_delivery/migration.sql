/*
  Warnings:

  - You are about to drop the column `endDate` on the `orders` table. All the data in the column will be lost.
  - You are about to drop the column `startDate` on the `orders` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `orders` DROP COLUMN `endDate`,
    DROP COLUMN `startDate`;
