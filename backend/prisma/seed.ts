import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Seeding database...');

  // Hash passwords
  const adminPassword = await bcrypt.hash('admin123', 10);
  const userPassword = await bcrypt.hash('password123', 10);

  // Create Departments (7 departments)
  console.log('\n📋 Creating departments...');
  const generalDept = await prisma.department.upsert({
    where: { code: 'DEPT_GENERAL' },
    update: {},
    create: {
      code: 'DEPT_GENERAL',
      name: 'Bộ phận tổng hợp',
      description: 'Bộ phận tổng hợp',
    },
  });

  const qualityDept = await prisma.department.upsert({
    where: { code: 'DEPT_QUALITY' },
    update: {},
    create: {
      code: 'DEPT_QUALITY',
      name: 'Bộ phận chất lượng',
      description: 'Bộ phận chất lượng',
    },
  });

  const businessDept = await prisma.department.upsert({
    where: { code: 'DEPT_BUSINESS' },
    update: {},
    create: {
      code: 'DEPT_BUSINESS',
      name: 'Bộ phận kinh doanh',
      description: 'Bộ phận kinh doanh',
    },
  });

  const accountingDept = await prisma.department.upsert({
    where: { code: 'DEPT_ACCOUNTING' },
    update: {},
    create: {
      code: 'DEPT_ACCOUNTING',
      name: 'Bộ phận kế toán',
      description: 'Bộ phận kế toán',
    },
  });

  const purchasingDept = await prisma.department.upsert({
    where: { code: 'DEPT_PURCHASING' },
    update: {},
    create: {
      code: 'DEPT_PURCHASING',
      name: 'Bộ phận thu mua',
      description: 'Bộ phận thu mua',
    },
  });

  const productionDept = await prisma.department.upsert({
    where: { code: 'DEPT_PRODUCTION' },
    update: {},
    create: {
      code: 'DEPT_PRODUCTION',
      name: 'Bộ phận sản xuất',
      description: 'Bộ phận sản xuất',
    },
  });

  const technicalDept = await prisma.department.upsert({
    where: { code: 'DEPT_TECHNICAL' },
    update: {},
    create: {
      code: 'DEPT_TECHNICAL',
      name: 'Bộ phận kỹ thuật',
      description: 'Bộ phận kỹ thuật',
    },
  });

  console.log('✅ Departments created');

  // Create SubDepartments
  console.log('\n📋 Creating sub-departments...');

  // General sub-departments
  await prisma.subDepartment.upsert({
    where: { code: 'SUBDEPT_GENERAL_PRICING' },
    update: {},
    create: {
      code: 'SUBDEPT_GENERAL_PRICING',
      name: 'Phòng giá thành',
      description: 'Phòng giá thành',
      departmentId: generalDept.id,
    },
  });

  await prisma.subDepartment.upsert({
    where: { code: 'SUBDEPT_GENERAL_PARTNERS' },
    update: {},
    create: {
      code: 'SUBDEPT_GENERAL_PARTNERS',
      name: 'Phòng chăm sóc',
      description: 'Phòng chăm sóc',
      departmentId: generalDept.id,
    },
  });

  // Quality sub-departments
  const qualityPersonnelSubDept = await prisma.subDepartment.upsert({
    where: { code: 'SUBDEPT_QUALITY_PERSONNEL' },
    update: {},
    create: {
      code: 'SUBDEPT_QUALITY_PERSONNEL',
      name: 'Phòng chất lượng nhân sự',
      description: 'Phòng chất lượng nhân sự',
      departmentId: qualityDept.id,
    },
  });

  const qualityProcessSubDept = await prisma.subDepartment.upsert({
    where: { code: 'SUBDEPT_QUALITY_PROCESS' },
    update: {},
    create: {
      code: 'SUBDEPT_QUALITY_PROCESS',
      name: 'Phòng chất lượng quy trình',
      description: 'Phòng chất lượng quy trình',
      departmentId: qualityDept.id,
    },
  });

  // Business sub-departments
  await prisma.subDepartment.upsert({
    where: { code: 'SUBDEPT_BUSINESS_INTERNATIONAL' },
    update: {},
    create: {
      code: 'SUBDEPT_BUSINESS_INTERNATIONAL',
      name: 'Phòng KD Quốc Tế',
      description: 'Phòng KD Quốc Tế',
      departmentId: businessDept.id,
    },
  });

  await prisma.subDepartment.upsert({
    where: { code: 'SUBDEPT_BUSINESS_DOMESTIC' },
    update: {},
    create: {
      code: 'SUBDEPT_BUSINESS_DOMESTIC',
      name: 'Phòng KD Nội Địa',
      description: 'Phòng KD Nội Địa',
      departmentId: businessDept.id,
    },
  });

  // Accounting sub-departments
  await prisma.subDepartment.upsert({
    where: { code: 'SUBDEPT_ACCOUNTING_ADMIN' },
    update: {},
    create: {
      code: 'SUBDEPT_ACCOUNTING_ADMIN',
      name: 'Phòng KT Hành chính',
      description: 'Phòng KT Hành chính',
      departmentId: accountingDept.id,
    },
  });

  await prisma.subDepartment.upsert({
    where: { code: 'SUBDEPT_ACCOUNTING_TAX' },
    update: {},
    create: {
      code: 'SUBDEPT_ACCOUNTING_TAX',
      name: 'Phòng KT thuế',
      description: 'Phòng KT thuế',
      departmentId: accountingDept.id,
    },
  });

  // Purchasing sub-departments
  await prisma.subDepartment.upsert({
    where: { code: 'SUBDEPT_PURCHASING_MATERIALS' },
    update: {},
    create: {
      code: 'SUBDEPT_PURCHASING_MATERIALS',
      name: 'Phòng thu mua NVL',
      description: 'Phòng thu mua NVL',
      departmentId: purchasingDept.id,
    },
  });

  await prisma.subDepartment.upsert({
    where: { code: 'SUBDEPT_PURCHASING_EQUIPMENT' },
    update: {},
    create: {
      code: 'SUBDEPT_PURCHASING_EQUIPMENT',
      name: 'Phòng mua Thiết bị',
      description: 'Phòng mua Thiết bị',
      departmentId: purchasingDept.id,
    },
  });

  // Production sub-departments
  const productionManagementSubDept = await prisma.subDepartment.upsert({
    where: { code: 'SUBDEPT_PRODUCTION_MANAGEMENT' },
    update: {},
    create: {
      code: 'SUBDEPT_PRODUCTION_MANAGEMENT',
      name: 'Phòng QLSX',
      description: 'Phòng QLSX',
      departmentId: productionDept.id,
    },
  });

  await prisma.subDepartment.upsert({
    where: { code: 'SUBDEPT_PRODUCTION_WAREHOUSE' },
    update: {},
    create: {
      code: 'SUBDEPT_PRODUCTION_WAREHOUSE',
      name: 'Quản lý kho',
      description: 'Quản lý kho',
      departmentId: productionDept.id,
    },
  });

  // Technical sub-departments
  await prisma.subDepartment.upsert({
    where: { code: 'SUBDEPT_TECHNICAL_QUALITY' },
    update: {},
    create: {
      code: 'SUBDEPT_TECHNICAL_QUALITY',
      name: 'Phòng QLHTM',
      description: 'Phòng QLHTM',
      departmentId: technicalDept.id,
    },
  });

  await prisma.subDepartment.upsert({
    where: { code: 'SUBDEPT_TECHNICAL_MECHANICAL' },
    update: {},
    create: {
      code: 'SUBDEPT_TECHNICAL_MECHANICAL',
      name: 'Phòng cơ- điện',
      description: 'Phòng cơ- điện',
      departmentId: technicalDept.id,
    },
  });

  console.log('✅ Sub-departments created');

  // Create Positions
  console.log('\n📋 Creating positions...');
  const qcStaffPos = await prisma.position.upsert({
    where: { code: 'POS_QC_STAFF' },
    update: {},
    create: {
      code: 'POS_QC_STAFF',
      name: 'Nhân viên QC',
      description: 'Nhân viên kiểm tra chất lượng',
      level: 'Junior',
    },
  });

  const qcLeadPos = await prisma.position.upsert({
    where: { code: 'POS_QC_LEAD' },
    update: {},
    create: {
      code: 'POS_QC_LEAD',
      name: 'Trưởng nhóm QC',
      description: 'Trưởng nhóm kiểm tra chất lượng',
      level: 'Senior',
    },
  });

  const prodWorkerPos = await prisma.position.upsert({
    where: { code: 'POS_PROD_WORKER' },
    update: {},
    create: {
      code: 'POS_PROD_WORKER',
      name: 'Nhân viên sản xuất',
      description: 'Nhân viên vận hành dây chuyền',
      level: 'Junior',
    },
  });

  console.log('✅ Positions created');

  // Create admin user
  console.log('\n👤 Creating users...');
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: 'ADMIN' as any,
      isActive: true,
    },
  });

  console.log('✅ Admin user created:', admin.email);

  // Create QC staff user (Nguyễn Văn An)
  const qcStaff = await prisma.user.upsert({
    where: { email: 'an.nguyen@company.com' },
    update: { password: userPassword }, // Update password
    create: {
      email: 'an.nguyen@company.com',
      password: userPassword,
      firstName: 'Nguyễn',
      lastName: 'Văn An',
      role: 'TEAM_LEAD' as any,
      isActive: true,
      departmentId: qualityDept.id,
      subDepartmentId: qualityPersonnelSubDept.id,
      employees: {
        create: {
          employeeCode: 'NV001',
          gender: 'MALE',
          dateOfBirth: new Date('1990-05-15'),
          phoneNumber: '0901234567',
          address: '123 Nguyễn Văn Linh, Q.7, TP.HCM',
          positionId: qcStaffPos.id,
          departmentId: qualityDept.id,
          subDepartmentId: qualityPersonnelSubDept.id,
          hireDate: new Date('2022-01-15'),
          contractType: 'PERMANENT',
          educationLevel: 'BACHELOR',
          specialization: 'Kiểm tra chất lượng thực phẩm',
          specialSkills: 'HACCP, ISO 22000',
          baseSalary: 15000000,
          kpiLevel: 100,
          weight: 65,
          height: 170,
          shirtSize: 'M',
          pantSize: '32',
          shoeSize: '42',
          bankAccount: '1234567890',
          lockerNumber: 'L001',
          notes: 'Nhân viên tích cực, có kinh nghiệm',
        },
      },
    },
  });

  console.log('✅ QC staff user created:', qcStaff.email);

  // Create QC lead user (Trần Thị Bình)
  const qcLead = await prisma.user.upsert({
    where: { email: 'binh.tran@company.com' },
    update: { password: userPassword }, // Update password
    create: {
      email: 'binh.tran@company.com',
      password: userPassword,
      firstName: 'Trần',
      lastName: 'Thị Bình',
      role: 'DEPARTMENT_HEAD' as any,
      isActive: true,
      departmentId: qualityDept.id,
      subDepartmentId: qualityProcessSubDept.id,
      employees: {
        create: {
          employeeCode: 'NV002',
          gender: 'FEMALE',
          dateOfBirth: new Date('1992-08-20'),
          phoneNumber: '0902345678',
          address: '456 Lê Văn Việt, Q.9, TP.HCM',
          positionId: qcLeadPos.id,
          departmentId: qualityDept.id,
          subDepartmentId: qualityProcessSubDept.id,
          hireDate: new Date('2021-03-10'),
          contractType: 'PERMANENT',
          educationLevel: 'MASTER',
          specialization: 'Quản lý chất lượng',
          specialSkills: 'Six Sigma, Lean Manufacturing',
          baseSalary: 20000000,
          kpiLevel: 120,
          weight: 58,
          height: 165,
          shirtSize: 'S',
          pantSize: '28',
          shoeSize: '38',
          bankAccount: '0987654321',
          lockerNumber: 'L002',
          notes: 'Lãnh đạo tốt, có tầm nhìn',
        },
      },
    },
  });

  console.log('✅ QC lead user created:', qcLead.email);

  // Create production worker user
  const prodWorker = await prisma.user.upsert({
    where: { email: 'employee@example.com' },
    update: { password: userPassword }, // Update password
    create: {
      email: 'employee@example.com',
      password: userPassword,
      firstName: 'Employee',
      lastName: 'User',
      role: 'EMPLOYEE' as any,
      isActive: true,
      departmentId: productionDept.id,
      subDepartmentId: productionManagementSubDept.id,
      employees: {
        create: {
          employeeCode: 'NV003',
          gender: 'MALE',
          dateOfBirth: new Date('1995-03-10'),
          phoneNumber: '0903456789',
          address: '789 Trần Hưng Đạo, Q.1, TP.HCM',
          positionId: prodWorkerPos.id,
          departmentId: productionDept.id,
          subDepartmentId: productionManagementSubDept.id,
          hireDate: new Date('2023-06-01'),
          contractType: 'PERMANENT',
          educationLevel: 'HIGH_SCHOOL',
          baseSalary: 12000000,
          kpiLevel: 100,
          weight: 70,
          height: 175,
          shirtSize: 'L',
          pantSize: '34',
          shoeSize: '44',
          bankAccount: '1111111111',
          lockerNumber: 'L003',
        },
      },
    },
  });

  console.log('✅ Production worker user created:', prodWorker.email);

  // Create HR user (with ADMIN role)
  const hr = await prisma.user.upsert({
    where: { email: 'hr@example.com' },
    update: { password: userPassword }, // Update password
    create: {
      email: 'hr@example.com',
      password: userPassword,
      firstName: 'HR',
      lastName: 'Staff',
      role: 'ADMIN' as any,
      isActive: true,
    },
  });

  console.log('✅ HR user created:', hr.email);

  // Create Roles
  console.log('\n🔐 Creating roles...');
  const adminRole = await prisma.role.upsert({
    where: { name: 'Admin' },
    update: {},
    create: {
      name: 'Admin',
      description: 'Quản trị viên hệ thống',
      level: 1,
      isActive: true,
    },
  });

  const deptHeadRole = await prisma.role.upsert({
    where: { name: 'Trưởng bộ phận' },
    update: {},
    create: {
      name: 'Trưởng bộ phận',
      description: 'Trưởng bộ phận',
      level: 2,
      isActive: true,
    },
  });

  const teamLeadRole = await prisma.role.upsert({
    where: { name: 'Trưởng phòng' },
    update: {},
    create: {
      name: 'Trưởng phòng',
      description: 'Trưởng phòng/Nhóm',
      level: 3,
      isActive: true,
    },
  });

  const employeeRole = await prisma.role.upsert({
    where: { name: 'Nhân viên' },
    update: {},
    create: {
      name: 'Nhân viên',
      description: 'Nhân viên thường',
      level: 4,
      isActive: true,
    },
  });

  console.log('✅ Roles created');

  // Create Permissions
  console.log('\n🔐 Creating permissions...');
  const permissions = [
    // Employee permissions
    { action: 'CREATE', resource: 'EMPLOYEE', name: 'Tạo nhân viên' },
    { action: 'READ', resource: 'EMPLOYEE', name: 'Xem nhân viên' },
    { action: 'UPDATE', resource: 'EMPLOYEE', name: 'Cập nhật nhân viên' },
    { action: 'DELETE', resource: 'EMPLOYEE', name: 'Xóa nhân viên' },

    // Department permissions
    { action: 'CREATE', resource: 'DEPARTMENT', name: 'Tạo phòng ban' },
    { action: 'READ', resource: 'DEPARTMENT', name: 'Xem phòng ban' },
    { action: 'UPDATE', resource: 'DEPARTMENT', name: 'Cập nhật phòng ban' },
    { action: 'DELETE', resource: 'DEPARTMENT', name: 'Xóa phòng ban' },

    // Position permissions
    { action: 'CREATE', resource: 'POSITION', name: 'Tạo vị trí' },
    { action: 'READ', resource: 'POSITION', name: 'Xem vị trí' },
    { action: 'UPDATE', resource: 'POSITION', name: 'Cập nhật vị trí' },
    { action: 'DELETE', resource: 'POSITION', name: 'Xóa vị trí' },

    // Payroll permissions
    { action: 'CREATE', resource: 'PAYROLL', name: 'Tạo bảng lương' },
    { action: 'READ', resource: 'PAYROLL', name: 'Xem bảng lương' },
    { action: 'UPDATE', resource: 'PAYROLL', name: 'Cập nhật bảng lương' },
    { action: 'APPROVE', resource: 'PAYROLL', name: 'Duyệt bảng lương' },

    // Evaluation permissions
    { action: 'CREATE', resource: 'EVALUATION', name: 'Tạo đánh giá' },
    { action: 'READ', resource: 'EVALUATION', name: 'Xem đánh giá' },
    { action: 'UPDATE', resource: 'EVALUATION', name: 'Cập nhật đánh giá' },
    { action: 'APPROVE', resource: 'EVALUATION', name: 'Duyệt đánh giá' },

    // Quality Check permissions
    { action: 'CREATE', resource: 'QUALITY_CHECK', name: 'Tạo kiểm tra chất lượng' },
    { action: 'READ', resource: 'QUALITY_CHECK', name: 'Xem kiểm tra chất lượng' },
    { action: 'UPDATE', resource: 'QUALITY_CHECK', name: 'Cập nhật kiểm tra chất lượng' },
    { action: 'APPROVE', resource: 'QUALITY_CHECK', name: 'Duyệt kiểm tra chất lượng' },

    // Inspection permissions
    { action: 'CREATE', resource: 'INSPECTION', name: 'Tạo kiểm tra' },
    { action: 'READ', resource: 'INSPECTION', name: 'Xem kiểm tra' },
    { action: 'UPDATE', resource: 'INSPECTION', name: 'Cập nhật kiểm tra' },
    { action: 'APPROVE', resource: 'INSPECTION', name: 'Duyệt kiểm tra' },

    // Report permissions
    { action: 'READ', resource: 'REPORT', name: 'Xem báo cáo' },
    { action: 'EXPORT', resource: 'REPORT', name: 'Xuất báo cáo' },
  ];

  const createdPermissions = await Promise.all(
    permissions.map((perm) =>
      prisma.permission.upsert({
        where: { name: perm.name },
        update: {},
        create: {
          name: perm.name,
          action: perm.action as any,
          resource: perm.resource as any,
        },
      })
    )
  );

  console.log('✅ Permissions created');

  // Assign permissions to roles
  console.log('\n🔐 Assigning permissions to roles...');

  // Admin has all permissions
  for (const perm of createdPermissions) {
    await prisma.rolePermission.upsert({
      where: { roleId_permissionId: { roleId: adminRole.id, permissionId: perm.id } },
      update: {},
      create: {
        roleId: adminRole.id,
        permissionId: perm.id,
      },
    });
  }

  // Trưởng bộ phận - can manage employees, view payroll, approve evaluations
  const deptHeadPermissions = createdPermissions.filter(
    (p) =>
      (p.resource === 'EMPLOYEE' && ['READ', 'UPDATE'].includes(p.action)) ||
      (p.resource === 'PAYROLL' && ['READ'].includes(p.action)) ||
      (p.resource === 'EVALUATION' && ['READ', 'APPROVE'].includes(p.action)) ||
      (p.resource === 'QUALITY_CHECK' && ['READ', 'APPROVE'].includes(p.action)) ||
      (p.resource === 'REPORT' && ['READ', 'EXPORT'].includes(p.action))
  );

  for (const perm of deptHeadPermissions) {
    await prisma.rolePermission.upsert({
      where: { roleId_permissionId: { roleId: deptHeadRole.id, permissionId: perm.id } },
      update: {},
      create: {
        roleId: deptHeadRole.id,
        permissionId: perm.id,
      },
    });
  }

  // Trưởng phòng - can view employees, create quality checks, view reports
  const teamLeadPermissions = createdPermissions.filter(
    (p) =>
      (p.resource === 'EMPLOYEE' && ['READ'].includes(p.action)) ||
      (p.resource === 'QUALITY_CHECK' && ['CREATE', 'READ'].includes(p.action)) ||
      (p.resource === 'INSPECTION' && ['CREATE', 'READ'].includes(p.action)) ||
      (p.resource === 'REPORT' && ['READ'].includes(p.action))
  );

  for (const perm of teamLeadPermissions) {
    await prisma.rolePermission.upsert({
      where: { roleId_permissionId: { roleId: teamLeadRole.id, permissionId: perm.id } },
      update: {},
      create: {
        roleId: teamLeadRole.id,
        permissionId: perm.id,
      },
    });
  }

  // Nhân viên - can view own data and reports
  const employeePermissions = createdPermissions.filter(
    (p) =>
      (p.resource === 'EMPLOYEE' && ['READ'].includes(p.action)) ||
      (p.resource === 'PAYROLL' && ['READ'].includes(p.action)) ||
      (p.resource === 'EVALUATION' && ['READ'].includes(p.action)) ||
      (p.resource === 'REPORT' && ['READ'].includes(p.action))
  );

  for (const perm of employeePermissions) {
    await prisma.rolePermission.upsert({
      where: { roleId_permissionId: { roleId: employeeRole.id, permissionId: perm.id } },
      update: {},
      create: {
        roleId: employeeRole.id,
        permissionId: perm.id,
      },
    });
  }

  console.log('✅ Permissions assigned to roles');

  // Assign roles to users
  console.log('\n🔐 Assigning roles to users...');

  await prisma.userRoleAssignment.upsert({
    where: { userId_roleId: { userId: admin.id, roleId: adminRole.id } },
    update: {},
    create: {
      userId: admin.id,
      roleId: adminRole.id,
    },
  });

  await prisma.userRoleAssignment.upsert({
    where: { userId_roleId: { userId: qcStaff.id, roleId: teamLeadRole.id } },
    update: {},
    create: {
      userId: qcStaff.id,
      roleId: teamLeadRole.id,
    },
  });

  await prisma.userRoleAssignment.upsert({
    where: { userId_roleId: { userId: qcLead.id, roleId: deptHeadRole.id } },
    update: {},
    create: {
      userId: qcLead.id,
      roleId: deptHeadRole.id,
    },
  });

  await prisma.userRoleAssignment.upsert({
    where: { userId_roleId: { userId: prodWorker.id, roleId: employeeRole.id } },
    update: {},
    create: {
      userId: prodWorker.id,
      roleId: employeeRole.id,
    },
  });

  await prisma.userRoleAssignment.upsert({
    where: { userId_roleId: { userId: hr.id, roleId: adminRole.id } },
    update: {},
    create: {
      userId: hr.id,
      roleId: adminRole.id,
    },
  });

  console.log('✅ Roles assigned to users');

  console.log('✨ Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

