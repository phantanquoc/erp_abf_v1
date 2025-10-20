import prisma from '@config/database';
import { NotFoundError } from '@utils/errors';
import { getPaginationParams, calculateTotalPages } from '@utils/helpers';
import type { PaginatedResponse } from '@types';
import { UserRole } from '@types';
import bcrypt from 'bcryptjs';

export class UserService {
  async getAllUsers(page: number = 1, limit: number = 10): Promise<PaginatedResponse<any>> {
    const { skip } = getPaginationParams(page, limit);

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        skip,
        take: limit,
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          role: true,
          isActive: true,
          createdAt: true,
          departmentId: true,
          subDepartmentId: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.user.count(),
    ]);

    // Transform data to include department and subdepartment names
    const transformedUsers = await Promise.all(
      users.map(async (user: any) => {
        let departmentName = null;
        let subDepartmentName = null;

        if (user.departmentId) {
          const dept = await prisma.department.findUnique({
            where: { id: user.departmentId },
            select: { name: true },
          });
          departmentName = dept?.name;
        }

        if (user.subDepartmentId) {
          const subDept = await prisma.subDepartment.findUnique({
            where: { id: user.subDepartmentId },
            select: { name: true },
          });
          subDepartmentName = subDept?.name;
        }

        return {
          ...user,
          departmentName,
          subDepartmentName,
        };
      })
    );

    return {
      data: transformedUsers,
      total,
      page,
      limit,
      totalPages: calculateTotalPages(total, limit),
    };
  }

  async getUserById(id: string): Promise<any> {
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        departmentId: true,
        subDepartmentId: true,
      },
    });

    if (!user) {
      throw new NotFoundError('User not found');
    }

    // Get department and subdepartment names
    let departmentName = null;
    let subDepartmentName = null;

    if (user.departmentId) {
      const dept = await prisma.department.findUnique({
        where: { id: user.departmentId },
        select: { name: true },
      });
      departmentName = dept?.name;
    }

    if (user.subDepartmentId) {
      const subDept = await prisma.subDepartment.findUnique({
        where: { id: user.subDepartmentId },
        select: { name: true },
      });
      subDepartmentName = subDept?.name;
    }

    return {
      ...user,
      departmentName,
      subDepartmentName,
    };
  }

  async updateUser(
    id: string,
    data: {
      firstName?: string;
      lastName?: string;
      role?: string;
      isActive?: boolean;
      departmentId?: string | null;
      subDepartmentId?: string | null;
    }
  ): Promise<any> {
    const user = await prisma.user.findUnique({ where: { id } });

    if (!user) {
      throw new NotFoundError('User not found');
    }

    // Validate role if provided
    if (data.role) {
      const validRoles = Object.values(UserRole);
      if (!validRoles.includes(data.role as any)) {
        throw new Error(`Invalid role: ${data.role}`);
      }
    }

    const updated = await prisma.user.update({
      where: { id },
      data: {
        ...(data.firstName && { firstName: data.firstName }),
        ...(data.lastName && { lastName: data.lastName }),
        ...(data.role && { role: data.role as any }),
        ...(data.isActive !== undefined && { isActive: data.isActive }),
        ...(data.departmentId !== undefined && { departmentId: data.departmentId }),
        ...(data.subDepartmentId !== undefined && { subDepartmentId: data.subDepartmentId }),
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        isActive: true,
        departmentId: true,
        subDepartmentId: true,
        updatedAt: true,
      },
    });

    return updated;
  }

  async deleteUser(id: string): Promise<void> {
    const user = await prisma.user.findUnique({ where: { id } });

    if (!user) {
      throw new NotFoundError('User not found');
    }

    await prisma.user.delete({ where: { id } });
  }

  async getUserByEmail(email: string): Promise<any> {
    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        isActive: true,
      },
    });

    if (!user) {
      throw new NotFoundError('User not found');
    }

    return user;
  }

  async createUser(data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: string;
    departmentId?: string | null;
    subDepartmentId?: string | null;
  }): Promise<any> {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Validate role
    const validRoles = Object.values(UserRole);
    if (!validRoles.includes(data.role as any)) {
      throw new Error(`Invalid role: ${data.role}`);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // Create user
    const user = await prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        firstName: data.firstName,
        lastName: data.lastName,
        role: data.role as any,
        isActive: true,
        departmentId: data.departmentId || null,
        subDepartmentId: data.subDepartmentId || null,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        isActive: true,
        departmentId: true,
        subDepartmentId: true,
        createdAt: true,
      },
    });

    return user;
  }
}

export default new UserService();

