# 🔐 Frontend Permission System - Admin vs Employee

## 📋 Overview

Frontend có hệ thống phân quyền 2 cấp:
1. **Admin** - Xem tất cả phòng ban, Dashboard1 (admin dashboard)
2. **Employee** - Xem phòng ban của mình, EmployeeDashboard

---

## 🔄 How It Works

### 1. Login Flow
```
User enters credentials
    ↓
Backend validates & returns role (ADMIN, MANAGER, QC_STAFF, EMPLOYEE)
    ↓
Frontend maps role to department:
  - ADMIN → 'admin' (department)
  - MANAGER → 'quality' (department)
  - QC_STAFF → 'quality' (department)
  - EMPLOYEE → 'general' (department)
    ↓
User object stored with department field
    ↓
AuthContext updates user state
```

### 2. Dashboard Selection
```
Dashboard1.tsx checks: isAdmin(user.department)
    ↓
If admin (department === 'admin'):
  - Show Admin Dashboard (Dashboard1)
  - Display all departments stats
  - Show all management modules
    ↓
If not admin:
  - Show Employee Dashboard (EmployeeDashboard)
  - Display only their department stats
  - Show only their accessible modules
```

### 3. Module Access Control
```
Sidebar/Navigation checks: hasModuleAccess(module, role, department)
    ↓
Admin can access:
  - All modules (general, quality, business, accounting, etc.)
  - All sub-modules
    ↓
Employee can access:
  - Only their department modules
  - Only their sub-department modules
```

---

## 📁 Key Files

### Frontend Permission System
```
frontend/src/utils/permissions.ts
  - DEPARTMENTS: Define all departments
  - SUB_DEPARTMENTS: Define sub-departments
  - DEPARTMENT_PERMISSIONS: Module access rules
  - hasModuleAccess(): Check module access
  - hasSubModuleAccess(): Check sub-module access
  - isAdmin(): Check if user is admin
  - getDashboardPermissions(): Get dashboard features
  - getStatsForDepartment(): Get stats based on department
```

### Authentication
```
frontend/src/services/authService.ts
  - login(): Call backend API, map role to department
  - logout(): Clear tokens and user
  - refreshToken(): Refresh access token
  - getCurrentUser(): Get user from localStorage
  - getAccessToken(): Get access token from localStorage
```

### Components
```
frontend/src/pages/Dashboard1.tsx
  - Admin dashboard showing all departments
  - Shows stats for all departments
  - Navigation to all modules

frontend/src/pages/EmployeeDashboard.tsx
  - Employee dashboard showing their department
  - Shows stats for their department only
  - Navigation to their modules only

frontend/src/components/Sidebar.tsx
  - Shows menu items based on user permissions
  - Hides modules user doesn't have access to
```

---

## 🧪 Test Credentials

### Admin User
```
Email: admin@example.com
Password: admin123
Role: ADMIN
Department: admin
Dashboard: Dashboard1 (Admin Dashboard)
Access: All modules, all departments
```

### Employee User
```
Email: an.nguyen@company.com
Password: password123
Role: EMPLOYEE
Department: general
Dashboard: EmployeeDashboard (Employee Dashboard)
Access: Only general department modules
```

### QC Staff User
```
Email: quality_pr@gmail.com
Password: password123
Role: QC_STAFF
Department: quality
Dashboard: EmployeeDashboard (Employee Dashboard)
Access: Only quality department modules
```

---

## 🎯 Admin Dashboard Features

When logged in as admin:

### 1. Dashboard1 (Admin Dashboard)
- ✅ View all department statistics
- ✅ View company-wide metrics
- ✅ Quick stats for all departments
- ✅ Department cards with detailed stats
- ✅ Navigation to all modules

### 2. Accessible Modules
- ✅ General Management
- ✅ Quality Management
- ✅ Business Management
- ✅ Accounting Management
- ✅ Purchasing Management
- ✅ Production Management
- ✅ Technical Management
- ✅ Common Management

### 3. Department Stats
Admin sees:
- Total employees: 1250
- Revenue: 45,000,000
- Orders: 320
- Products: 128

---

## 👤 Employee Dashboard Features

When logged in as employee:

### 1. EmployeeDashboard
- ✅ View personal tasks
- ✅ View department statistics
- ✅ View personal stats only
- ✅ Navigation to department modules only

### 2. Accessible Modules
Depends on department:
- Quality staff: Quality Management only
- General staff: General Management only
- Production staff: Production Management only
- etc.

### 3. Department Stats
Employee sees:
- Their personal tasks
- Their department stats
- Their sub-department stats (if applicable)

---

## 🔐 Permission Rules

### Admin (department === 'admin')
```javascript
- Can access ALL modules
- Can access ALL sub-modules
- Can view ALL department stats
- Can view company-wide metrics
- Dashboard: Dashboard1 (Admin)
```

### Department Head (position includes 'Trưởng')
```javascript
- Can access their department modules
- Can access ALL sub-modules in their department
- Can view their department stats
- Dashboard: EmployeeDashboard
```

### Employee (default)
```javascript
- Can access their department modules
- Can access only their sub-module
- Can view their department stats
- Dashboard: EmployeeDashboard
```

---

## 📊 Department Mapping

| Backend Role | Frontend Department | Dashboard | Access |
|---|---|---|---|
| ADMIN | admin | Dashboard1 | All modules |
| MANAGER | quality | EmployeeDashboard | Quality only |
| QC_STAFF | quality | EmployeeDashboard | Quality only |
| EMPLOYEE | general | EmployeeDashboard | General only |

---

## 🔄 How to Add New Department

1. **Add to DEPARTMENTS** in `permissions.ts`:
```javascript
export const DEPARTMENTS = {
  // ... existing
  NEW_DEPT: 'new_dept',
};
```

2. **Add permission rule** in `DEPARTMENT_PERMISSIONS`:
```javascript
{
  module: 'new_module',
  allowedDepartments: [DEPARTMENTS.ADMIN, DEPARTMENTS.NEW_DEPT]
}
```

3. **Add to backend role mapping** in `authService.ts`:
```javascript
case 'NEW_ROLE':
  return 'new_dept';
```

4. **Create dashboard component** for the department

5. **Add routes** in `App.tsx`

---

## 🧪 Testing Permission System

### Test Admin Access
1. Login as admin@example.com / admin123
2. Should see Dashboard1
3. Should see all department cards
4. Should see all modules in sidebar
5. Click on any module - should work

### Test Employee Access
1. Login as an.nguyen@company.com / password123
2. Should see EmployeeDashboard
3. Should see only general department stats
4. Should see only general module in sidebar
5. Try accessing other modules - should be blocked

### Test Sub-Module Access
1. Login as quality_pr@gmail.com / password123
2. Go to Quality Management
3. Should see only "process" sub-module
4. Try accessing "personnel" - should be blocked

---

## 🐛 Debugging

### Check User Department
```javascript
// In browser console
const user = JSON.parse(localStorage.getItem('user'));
console.log(user.department); // Should be 'admin', 'quality', 'general', etc.
```

### Check Module Access
```javascript
// In browser console
import { hasModuleAccess } from './utils/permissions';
hasModuleAccess('quality', user.role, user.department);
```

### Check Admin Status
```javascript
// In browser console
import { isAdmin } from './utils/permissions';
isAdmin(user.department); // Should be true for admin
```

---

## 📝 Next Steps

1. ✅ Login with admin account
2. ✅ Verify Dashboard1 shows all departments
3. ✅ Verify all modules are accessible
4. ✅ Login with employee account
5. ✅ Verify EmployeeDashboard shows only their department
6. ✅ Verify only their modules are accessible
7. ⬜ Implement employee list page with permission checks
8. ⬜ Implement role-based UI controls

---

**Permission system is ready for testing! 🚀**

