/*
  Warnings:

  - You are about to drop the column `department` on the `employees` table. All the data in the column will be lost.
  - You are about to drop the column `position` on the `employees` table. All the data in the column will be lost.
  - You are about to drop the column `salary` on the `employees` table. All the data in the column will be lost.
  - You are about to drop the column `allowances` on the `payrolls` table. All the data in the column will be lost.
  - You are about to drop the column `bonuses` on the `payrolls` table. All the data in the column will be lost.
  - You are about to drop the column `deductions` on the `payrolls` table. All the data in the column will be lost.
  - Added the required column `baseSalary` to the `employees` table without a default value. This is not possible if the table is not empty.
  - Added the required column `departmentId` to the `employees` table without a default value. This is not possible if the table is not empty.
  - Added the required column `positionId` to the `employees` table without a default value. This is not possible if the table is not empty.
  - Added the required column `totalDeductions` to the `payrolls` table without a default value. This is not possible if the table is not empty.
  - Added the required column `totalIncome` to the `payrolls` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('MALE', 'FEMALE', 'OTHER');

-- CreateEnum
CREATE TYPE "ContractType" AS ENUM ('PERMANENT', 'TEMPORARY', 'PROBATION', 'PART_TIME');

-- CreateEnum
CREATE TYPE "EmployeeEducationLevel" AS ENUM ('HIGH_SCHOOL', 'ASSOCIATE', 'BACHELOR', 'MASTER', 'DOCTORATE');

-- AlterTable
ALTER TABLE "employees" DROP COLUMN "department",
DROP COLUMN "position",
DROP COLUMN "salary",
ADD COLUMN     "address" TEXT,
ADD COLUMN     "bankAccount" TEXT,
ADD COLUMN     "baseSalary" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "contractType" "ContractType" NOT NULL DEFAULT 'PERMANENT',
ADD COLUMN     "dateOfBirth" TIMESTAMP(3),
ADD COLUMN     "departmentId" TEXT NOT NULL,
ADD COLUMN     "educationLevel" "EmployeeEducationLevel",
ADD COLUMN     "gender" "Gender",
ADD COLUMN     "height" DOUBLE PRECISION,
ADD COLUMN     "kpiLevel" DOUBLE PRECISION,
ADD COLUMN     "lockerNumber" TEXT,
ADD COLUMN     "notes" TEXT,
ADD COLUMN     "pantSize" TEXT,
ADD COLUMN     "phoneNumber" TEXT,
ADD COLUMN     "positionId" TEXT NOT NULL,
ADD COLUMN     "responsibilityCode" TEXT,
ADD COLUMN     "shirtSize" TEXT,
ADD COLUMN     "shoeSize" TEXT,
ADD COLUMN     "specialSkills" TEXT,
ADD COLUMN     "specialization" TEXT,
ADD COLUMN     "subDepartmentId" TEXT,
ADD COLUMN     "weight" DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "payrolls" DROP COLUMN "allowances",
DROP COLUMN "bonuses",
DROP COLUMN "deductions",
ADD COLUMN     "healthInsurance" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "kpiBonus" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "leaveDays" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "otherAllowances" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "overtimeHours" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "personalIncomeTax" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "positionAllowance" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "projectBonus" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "socialInsurance" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "totalDeductions" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "totalIncome" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "unemploymentInsurance" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "workDays" INTEGER NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "departments" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "departments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sub_departments" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "departmentId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "sub_departments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "positions" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "level" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "positions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "employee_profiles" (
    "id" TEXT NOT NULL,
    "employeeId" TEXT NOT NULL,
    "profileDocuments" TEXT,
    "activities" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "employee_profiles_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "departments_code_key" ON "departments"("code");

-- CreateIndex
CREATE UNIQUE INDEX "departments_name_key" ON "departments"("name");

-- CreateIndex
CREATE UNIQUE INDEX "sub_departments_code_key" ON "sub_departments"("code");

-- CreateIndex
CREATE UNIQUE INDEX "positions_code_key" ON "positions"("code");

-- CreateIndex
CREATE UNIQUE INDEX "positions_name_key" ON "positions"("name");

-- CreateIndex
CREATE UNIQUE INDEX "employee_profiles_employeeId_key" ON "employee_profiles"("employeeId");

-- AddForeignKey
ALTER TABLE "sub_departments" ADD CONSTRAINT "sub_departments_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "departments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employees" ADD CONSTRAINT "employees_positionId_fkey" FOREIGN KEY ("positionId") REFERENCES "positions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employees" ADD CONSTRAINT "employees_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "departments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employees" ADD CONSTRAINT "employees_subDepartmentId_fkey" FOREIGN KEY ("subDepartmentId") REFERENCES "sub_departments"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "employee_profiles" ADD CONSTRAINT "employee_profiles_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "employees"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payrolls" ADD CONSTRAINT "payrolls_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "employees"("id") ON DELETE CASCADE ON UPDATE CASCADE;
