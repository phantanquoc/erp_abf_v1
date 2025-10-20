import prisma from '@config/database';
import { NotFoundError } from '@utils/errors';
import { getPaginationParams, calculateTotalPages } from '@utils/helpers';
import type { PaginatedResponse } from '@types';

export class EmployeeService {
  async getAllEmployees(page: number = 1, limit: number = 10): Promise<PaginatedResponse<any>> {
    const { skip } = getPaginationParams(page, limit);

    const [employees, total] = await Promise.all([
      prisma.employee.findMany({
        skip,
        take: limit,
        include: {
          user: {
            select: {
              email: true,
              firstName: true,
              lastName: true,
            },
          },
          position: true,
          department: true,
          subDepartment: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.employee.count(),
    ]);

    return {
      data: employees,
      total,
      page,
      limit,
      totalPages: calculateTotalPages(total, limit),
    };
  }

  async getEmployeeById(id: string): Promise<any> {
    const employee = await prisma.employee.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            email: true,
            firstName: true,
            lastName: true,
            isActive: true,
          },
        },
        position: true,
        department: true,
        subDepartment: true,
        responsibilities: true,
        evaluations: true,
        payrolls: true,
        profile: true,
      },
    });

    if (!employee) {
      throw new NotFoundError('Employee not found');
    }

    return employee;
  }

  async getEmployeeByCode(employeeCode: string): Promise<any> {
    const employee = await prisma.employee.findUnique({
      where: { employeeCode },
      include: {
        user: true,
        position: true,
        department: true,
        subDepartment: true,
      },
    });

    if (!employee) {
      throw new NotFoundError('Employee not found');
    }

    return employee;
  }

  async createEmployee(data: any): Promise<any> {
    const employee = await prisma.employee.create({
      data: {
        employeeCode: data.employeeCode,
        userId: data.userId,
        gender: data.gender,
        dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
        phoneNumber: data.phoneNumber,
        address: data.address,
        positionId: data.positionId,
        departmentId: data.departmentId,
        subDepartmentId: data.subDepartmentId,
        status: data.status || 'ACTIVE',
        hireDate: new Date(data.hireDate),
        contractType: data.contractType || 'PERMANENT',
        educationLevel: data.educationLevel,
        specialization: data.specialization,
        specialSkills: data.specialSkills,
        baseSalary: data.baseSalary,
        kpiLevel: data.kpiLevel,
        responsibilityCode: data.responsibilityCode,
        weight: data.weight,
        height: data.height,
        shirtSize: data.shirtSize,
        pantSize: data.pantSize,
        shoeSize: data.shoeSize,
        bankAccount: data.bankAccount,
        lockerNumber: data.lockerNumber,
        notes: data.notes,
      },
      include: {
        user: true,
        position: true,
        department: true,
        subDepartment: true,
      },
    });

    return employee;
  }

  async updateEmployee(id: string, data: any): Promise<any> {
    const employee = await prisma.employee.findUnique({ where: { id } });

    if (!employee) {
      throw new NotFoundError('Employee not found');
    }

    const updated = await prisma.employee.update({
      where: { id },
      data: {
        ...(data.gender && { gender: data.gender }),
        ...(data.dateOfBirth && { dateOfBirth: new Date(data.dateOfBirth) }),
        ...(data.phoneNumber && { phoneNumber: data.phoneNumber }),
        ...(data.address && { address: data.address }),
        ...(data.positionId && { positionId: data.positionId }),
        ...(data.departmentId && { departmentId: data.departmentId }),
        ...(data.subDepartmentId && { subDepartmentId: data.subDepartmentId }),
        ...(data.status && { status: data.status }),
        ...(data.contractType && { contractType: data.contractType }),
        ...(data.educationLevel && { educationLevel: data.educationLevel }),
        ...(data.specialization && { specialization: data.specialization }),
        ...(data.specialSkills && { specialSkills: data.specialSkills }),
        ...(data.baseSalary && { baseSalary: data.baseSalary }),
        ...(data.kpiLevel !== undefined && { kpiLevel: data.kpiLevel }),
        ...(data.responsibilityCode && { responsibilityCode: data.responsibilityCode }),
        ...(data.weight && { weight: data.weight }),
        ...(data.height && { height: data.height }),
        ...(data.shirtSize && { shirtSize: data.shirtSize }),
        ...(data.pantSize && { pantSize: data.pantSize }),
        ...(data.shoeSize && { shoeSize: data.shoeSize }),
        ...(data.bankAccount && { bankAccount: data.bankAccount }),
        ...(data.lockerNumber && { lockerNumber: data.lockerNumber }),
        ...(data.notes && { notes: data.notes }),
      },
      include: {
        user: true,
        position: true,
        department: true,
        subDepartment: true,
      },
    });

    return updated;
  }

  async deleteEmployee(id: string): Promise<void> {
    const employee = await prisma.employee.findUnique({ where: { id } });

    if (!employee) {
      throw new NotFoundError('Employee not found');
    }

    await prisma.employee.delete({ where: { id } });
  }
}

export default new EmployeeService();

