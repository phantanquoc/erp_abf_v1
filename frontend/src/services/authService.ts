import { LoginRequest, RegisterRequest, AuthResponse, User, UserRole } from '../types/auth';

// API Base URL
const API_BASE_URL = 'http://localhost:5000/api';

// Mock users theo phòng ban (fallback)
const MOCK_USERS = [
  {
    _id: 'admin-001',
    username: 'admin',
    email: 'admin@example.com',
    firstName: 'Admin',
    lastName: 'System',
    role: UserRole.ADMIN,
    department: 'admin',
    position: 'Quản trị hệ thống',
    employeeCode: 'ADM001',
    isActive: true,
    lastLogin: new Date(),
    createdAt: new Date(),
    updatedAt: new Date()
  },
  // Quality Department - Head
  {
    _id: 'quality-head-001',
    username: 'quality_head',
    email: 'quality_head@gmail.com',
    firstName: 'Nguyễn',
    lastName: 'Trưởng Chất lượng',
    role: UserRole.MANAGER,
    department: 'quality',
    subDepartment: undefined, // Trưởng bộ phận không thuộc phòng con cụ thể
    position: 'Trưởng bộ phận Chất lượng',
    employeeCode: 'QLT-HEAD-001',
    isActive: true,
    lastLogin: new Date(),
    createdAt: new Date(),
    updatedAt: new Date()
  },
  // Quality Department - Personnel
  {
    _id: 'quality-personnel-001',
    username: 'quality_personnel',
    email: 'quality_personnel@gmail.com',
    firstName: 'Trần',
    lastName: 'Nhân sự CL',
    role: UserRole.EMPLOYEE,
    department: 'quality',
    subDepartment: 'personnel',
    position: 'Nhân viên Phòng chất lượng nhân sự',
    employeeCode: 'QLT-PER-001',
    isActive: true,
    lastLogin: new Date(),
    createdAt: new Date(),
    updatedAt: new Date()
  },
  // Quality Department - Process
  {
    _id: 'quality-process-001',
    username: 'quality_process',
    email: 'quality_pr@gmail.com',
    firstName: 'Lê',
    lastName: 'Quy trình CL',
    role: UserRole.EMPLOYEE,
    department: 'quality',
    subDepartment: 'process',
    position: 'Nhân viên Phòng chất lượng quy trình',
    employeeCode: 'QLT-PRO-001',
    gender: 'Nam',
    weight: 68,
    height: 172,
    shirtSize: 'L',
    pantSize: '32',
    shoeSize: '42',
    personalPhone: '0987654321',
    bankAccount: '1234567890123',
    lockerNumber: 'L-025',
    employeeStatus: 'Đang làm việc',
    baseSalary: 12000000,
    kpiLevel: 85,
    responsibilityCode: 'QLT-QT-001',
    evaluationScore: 4.2,
    notes: 'Nhân viên tích cực, có kinh nghiệm trong kiểm soát chất lượng quy trình',
    activities: ['Kiểm tra quy trình sản xuất', 'Đào tạo nhân viên mới', 'Báo cáo chất lượng'],
    profileDocuments: ['CV.pdf', 'Bang_cap.pdf', 'Chung_chi_an_toan.pdf'],
    isActive: true,
    lastLogin: new Date(),
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: 'production-001',
    username: 'production',
    email: 'production@gmail.com',
    firstName: 'Trần',
    lastName: 'Sản xuất',
    role: UserRole.EMPLOYEE,
    department: 'production',
    position: 'Nhân viên Sản xuất',
    employeeCode: 'PRD001',
    gender: 'Nữ',
    weight: 55,
    height: 165,
    shirtSize: 'M',
    pantSize: '28',
    shoeSize: '38',
    personalPhone: '0912345678',
    bankAccount: '9876543210987',
    lockerNumber: 'L-042',
    employeeStatus: 'Đang làm việc',
    baseSalary: 10500000,
    kpiLevel: 92,
    responsibilityCode: 'PRD-SX-001',
    evaluationScore: 4.5,
    notes: 'Nhân viên xuất sắc, có kỹ năng vận hành máy móc tốt',
    activities: ['Vận hành dây chuyền sản xuất', 'Kiểm tra chất lượng sản phẩm', 'Bảo trì thiết bị'],
    profileDocuments: ['CV.pdf', 'Chung_chi_van_hanh.pdf', 'Bao_hiem_xa_hoi.pdf'],
    isActive: true,
    lastLogin: new Date(),
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: 'business-001',
    username: 'business',
    email: 'business@gmail.com',
    firstName: 'Lê',
    lastName: 'Kinh doanh',
    role: UserRole.EMPLOYEE,
    department: 'business',
    position: 'Nhân viên Kinh doanh',
    employeeCode: 'BUS001',
    isActive: true,
    lastLogin: new Date(),
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: 'accounting-001',
    username: 'accounting',
    email: 'accounting@gmail.com',
    firstName: 'Phạm',
    lastName: 'Kế toán',
    role: UserRole.EMPLOYEE,
    department: 'accounting',
    position: 'Nhân viên Kế toán',
    employeeCode: 'ACC001',
    isActive: true,
    lastLogin: new Date(),
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: 'purchasing-001',
    username: 'purchasing',
    email: 'purchasing@gmail.com',
    firstName: 'Hoàng',
    lastName: 'Thu mua',
    role: UserRole.EMPLOYEE,
    department: 'purchasing',
    position: 'Nhân viên Thu mua',
    employeeCode: 'PUR001',
    isActive: true,
    lastLogin: new Date(),
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: 'technical-001',
    username: 'technical',
    email: 'technical@gmail.com',
    firstName: 'Vũ',
    lastName: 'Kỹ thuật',
    role: UserRole.EMPLOYEE,
    department: 'technical',
    position: 'Nhân viên Kỹ thuật',
    employeeCode: 'TEC001',
    isActive: true,
    lastLogin: new Date(),
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

const MOCK_CREDENTIALS = [
  { email: 'admin@gmail.com', password: '123123' },
  // Quality Department
  { email: 'quality_head@gmail.com', password: '123123' },
  { email: 'quality_personnel@gmail.com', password: '123123' },
  { email: 'quality_pr@gmail.com', password: '123123' },
  // Other departments
  { email: 'production@gmail.com', password: '123123' },
  { email: 'business@gmail.com', password: '123123' },
  { email: 'accounting@gmail.com', password: '123123' },
  { email: 'purchasing@gmail.com', password: '123123' },
  { email: 'technical@gmail.com', password: '123123' }
];

class AuthService {
  static async login(credentials: LoginRequest): Promise<AuthResponse> {
    try {
      console.log('🔐 Attempting login with:', credentials.email);
      console.log('📡 API URL:', `${API_BASE_URL}/auth/login`);

      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      console.log('📊 Response status:', response.status);

      if (!response.ok) {
        let errorMessage = 'Đăng nhập thất bại';
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          errorMessage = `HTTP ${response.status}: ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      const data = await response.json();
      console.log('✅ Response data:', data);

      if (!data.success || !data.data) {
        throw new Error(data.message || 'Đăng nhập thất bại');
      }

      // Map backend role to frontend UserRole
      const mapBackendRoleToUserRole = (backendRole: string): UserRole => {
        switch (backendRole?.toUpperCase()) {
          case 'ADMIN':
            return UserRole.ADMIN;
          case 'DEPARTMENT_HEAD':
            return UserRole.MANAGER;
          case 'TEAM_LEAD':
            return UserRole.MANAGER;
          case 'EMPLOYEE':
            return UserRole.EMPLOYEE;
          default:
            return UserRole.EMPLOYEE;
        }
      };

      // Map department name to department code for permission system
      const mapDepartmentNameToCode = (departmentName?: string): string => {
        if (!departmentName) return 'general';

        const nameMap: Record<string, string> = {
          'Bộ phận tổng hợp': 'general',
          'Bộ phận chất lượng': 'quality',
          'Bộ phận kinh doanh': 'business',
          'Bộ phận kế toán': 'accounting',
          'Bộ phận thu mua': 'purchasing',
          'Bộ phận sản xuất': 'production',
          'Bộ phận kỹ thuật': 'technical',
        };

        return nameMap[departmentName] || 'general';
      };

      // Map subdepartment name to subdepartment code
      const mapSubDepartmentNameToCode = (subDepartmentName?: string): string | undefined => {
        if (!subDepartmentName) return undefined;

        const nameMap: Record<string, string> = {
          'Phòng giá thành': 'pricing',
          'Phòng chăm sóc': 'partners',
          'Phòng chất lượng nhân sự': 'personnel',
          'Phòng chất lượng quy trình': 'process',
          'Phòng KD Quốc Tế': 'international',
          'Phòng KD Nội Địa': 'domestic',
          'Phòng KT Hành chính': 'admin',
          'Phòng KT thuế': 'tax',
          'Phòng thu mua NVL': 'materials',
          'Phòng mua Thiết bị': 'equipment',
          'Phòng QLSX': 'management',
          'Quản lý kho': 'warehouse',
          'Phòng QLHTM': 'quality',
          'Phòng cơ- điện': 'mechanical',
        };

        return nameMap[subDepartmentName];
      };

      const authResponse: AuthResponse = {
        user: {
          _id: data.data.user.id,
          username: data.data.user.email.split('@')[0],
          email: data.data.user.email,
          firstName: data.data.user.firstName,
          lastName: data.data.user.lastName,
          role: mapBackendRoleToUserRole(data.data.user.role),
          department: data.data.user.role === 'ADMIN' ? 'admin' : mapDepartmentNameToCode(data.data.user.departmentName),
          subDepartment: mapSubDepartmentNameToCode(data.data.user.subDepartmentName),
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        accessToken: data.data.accessToken,
        refreshToken: data.data.refreshToken,
      };

      // Store in localStorage
      localStorage.setItem('accessToken', authResponse.accessToken);
      localStorage.setItem('refreshToken', authResponse.refreshToken);
      localStorage.setItem('user', JSON.stringify(authResponse.user));

      console.log('🎉 Login successful for:', authResponse.user.email);
      return authResponse;
    } catch (error) {
      console.error('❌ Login error:', error);
      if (error instanceof TypeError && error.message === 'Failed to fetch') {
        throw new Error('Không thể kết nối đến server. Vui lòng kiểm tra backend đang chạy tại http://localhost:5000');
      }
      throw error;
    }
  }

  static async register(userData: RegisterRequest): Promise<AuthResponse> {
    throw new Error('Đăng ký tài khoản hiện chưa được hỗ trợ');
  }

  static async logout(): Promise<void> {
    try {
      const refreshToken = localStorage.getItem('refreshToken');

      if (refreshToken) {
        await fetch(`${API_BASE_URL}/auth/logout`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ refreshToken }),
        });
      }

      console.log('🚪 Logout successful');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
    }
  }

  static async refreshToken(): Promise<string | null> {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) return null;

      const response = await fetch(`${API_BASE_URL}/auth/refresh-token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refreshToken }),
      });

      if (!response.ok) {
        throw new Error('Token refresh failed');
      }

      const data = await response.json();

      if (!data.success || !data.data) {
        throw new Error('Token refresh failed');
      }

      const newAccessToken = data.data.accessToken;
      localStorage.setItem('accessToken', newAccessToken);

      return newAccessToken;
    } catch (error) {
      console.error('Token refresh error:', error);
      this.logout();
      return null;
    }
  }

  static getCurrentUser(): User | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  static getAccessToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  static isAuthenticated(): boolean {
    return !!this.getAccessToken() && !!this.getCurrentUser();
  }
}

export default AuthService;