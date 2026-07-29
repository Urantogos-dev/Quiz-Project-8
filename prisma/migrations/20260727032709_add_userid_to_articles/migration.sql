/*
  Warnings:

  - You are about to drop the `departments` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `employees` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `projects` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "employees" DROP CONSTRAINT "employees_departmentid_fkey";

-- AlterTable
ALTER TABLE "articles" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "userId" TEXT;

-- AlterTable
ALTER TABLE "quiz" ALTER COLUMN "userId" DROP NOT NULL;

-- DropTable
DROP TABLE "departments";

-- DropTable
DROP TABLE "employees";

-- DropTable
DROP TABLE "projects";
