/*
  Warnings:

  - The values [MANAGER,QC_STAFF] on the enum `UserRole` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "auth"."UserRole_new" AS ENUM ('ADMIN', 'DEPARTMENT_HEAD', 'TEAM_LEAD', 'EMPLOYEE', 'HR');
ALTER TABLE "auth"."users" ALTER COLUMN "role" DROP DEFAULT;
ALTER TABLE "auth"."users" ALTER COLUMN "role" TYPE "auth"."UserRole_new" USING ("role"::text::"auth"."UserRole_new");
ALTER TYPE "auth"."UserRole" RENAME TO "UserRole_old";
ALTER TYPE "auth"."UserRole_new" RENAME TO "UserRole";
DROP TYPE "auth"."UserRole_old";
ALTER TABLE "auth"."users" ALTER COLUMN "role" SET DEFAULT 'EMPLOYEE';
COMMIT;

-- AlterTable
ALTER TABLE "auth"."users" ADD COLUMN     "departmentId" TEXT,
ADD COLUMN     "subDepartmentId" TEXT;

-- AddForeignKey
ALTER TABLE "auth"."users" ADD CONSTRAINT "users_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "common"."departments"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "auth"."users" ADD CONSTRAINT "users_subDepartmentId_fkey" FOREIGN KEY ("subDepartmentId") REFERENCES "common"."sub_departments"("id") ON DELETE SET NULL ON UPDATE CASCADE;
