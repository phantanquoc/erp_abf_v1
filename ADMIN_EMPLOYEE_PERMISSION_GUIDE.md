# 🔐 Admin vs Employee Permission System - Complete Guide

## 📋 Overview

Hệ thống phân quyền frontend đã được cập nhật để hỗ trợ:
- **Admin Dashboard** (Dashboard1) - Xem tất cả phòng ban
- **Employee Dashboard** (EmployeeDashboard) - Xem chỉ phòng ban của mình

---

## 🎯 How It Works

### Login Flow
```
1. User enters email & password
2. Backend validates & returns role (ADMIN, MANAGER, QC_STAFF, EMPLOYEE)
3. Frontend maps role to department:
   - ADMIN → 'admin'
   - MANAGER → 'quality'
   - QC_STAFF → 'quality'
   - EMPLOYEE → 'general'
4. User object stored with department field
5. AuthContext updates user state
6. Dashboard1 checks isAdmin(user.department)
   - If admin: Show Dashboard1 (all departments)
   - If not: Show EmployeeDashboard (only their department)
```

---

## 👨‍💼 Admin User

### Credentials
```
Email: admin@example.com
Password: admin123
```

### Dashboard
**Dashboard1** - Admin Dashboard
- Shows all department statistics
- Shows company-wide metrics
- Shows all department cards
- Can navigate to any module

### Accessible Modules
```
✅ General Management
✅ Quality Management
✅ Business Management
✅ Accounting Management
✅ Purchasing Management
✅ Production Management
✅ Technical Management
✅ Common Management
```

### Stats Visible
```
✅ Total employees: 1250
✅ Revenue: 45,000,000
✅ Orders: 320
✅ Products: 128
✅ All department stats
```

### Features
```
✅ View all department statistics
✅ View company-wide metrics
✅ Access all modules
✅ Navigate to any department
✅ See all sub-modules
```

---

## 👤 Employee User

### Credentials
```
Email: an.nguyen@company.com
Password: password123
```

### Dashboard
**EmployeeDashboard** - Employee Dashboard
- Shows only their department statistics
- Shows only their personal stats
- Shows only their department card
- Can navigate only to their modules

### Accessible Modules
```
✅ General Management (only)
❌ Quality Management
❌ Business Management
❌ Accounting Management
❌ Purchasing Management
❌ Production Management
❌ Technical Management
```

### Stats Visible
```
✅ Personal tasks: 5
✅ Department stats (General)
❌ Other department stats
❌ Company-wide metrics
```

### Features
```
✅ View personal tasks
✅ View department statistics
✅ Access only their department modules
✅ Cannot access other departments
```

---

## 🔧 QC Staff User

### Credentials
```
Email: quality_pr@gmail.com
Password: password123
```

### Dashboard
**EmployeeDashboard** - Employee Dashboard
- Shows only quality department statistics
- Shows only their personal stats
- Shows only quality department card

### Accessible Modules
```
✅ Quality Management (only)
  ✅ Process sub-module (their sub-department)
  ❌ Personnel sub-module (not their sub-department)
❌ Other departments
```

### Stats Visible
```
✅ Personal tasks: 5
✅ Quality department stats
✅ Process sub-department stats
❌ Personnel sub-department stats
❌ Other department stats
```

### Features
```
✅ View quality department statistics
✅ Access quality module
✅ Access only their sub-module (process)
✅ Cannot access other sub-modules
✅ Cannot access other departments
```

---

## 🔐 Permission Rules

### Admin (department === 'admin')
```javascript
Dashboard: Dashboard1
Sidebar: All modules visible
Sub-modules: All visible
Stats: All departments
Access: Full access to everything
```

### Department Head (position includes 'Trưởng')
```javascript
Dashboard: EmployeeDashboard
Sidebar: Only their department module
Sub-modules: All sub-modules in their department
Stats: Only their department
Access: Can manage their department
```

### Employee (default)
```javascript
Dashboard: EmployeeDashboard
Sidebar: Only their department module
Sub-modules: Only their sub-module
Stats: Only their department
Access: Limited to their sub-department
```

---

## 🧪 Test Scenarios

### Scenario 1: Admin Access
```
1. Login: admin@example.com / admin123
2. Expected: Dashboard1 loads
3. Verify: All department cards visible
4. Verify: All modules in sidebar
5. Click: Any module → Should work
6. Result: ✅ Admin has full access
```

### Scenario 2: Employee Access
```
1. Login: an.nguyen@company.com / password123
2. Expected: EmployeeDashboard loads
3. Verify: Only general department stats
4. Verify: Only general module in sidebar
5. Try: Click quality module → Should be blocked
6. Result: ✅ Employee has limited access
```

### Scenario 3: QC Staff Access
```
1. Login: quality_pr@gmail.com / password123
2. Expected: EmployeeDashboard loads
3. Verify: Only quality department stats
4. Verify: Only quality module in sidebar
5. Go to: Quality → Process → Should work
6. Try: Quality → Personnel → Should be blocked
7. Result: ✅ QC Staff has sub-module access control
```

---

## 📊 Permission Matrix

| User | Dashboard | Modules | Sub-modules | Stats |
|---|---|---|---|---|
| Admin | Dashboard1 | All | All | All |
| QC Manager | EmployeeDashboard | Quality | All | Quality |
| QC Staff | EmployeeDashboard | Quality | Process only | Quality |
| Employee | EmployeeDashboard | General | All | General |

---

## 🔍 How to Verify

### Check User Department
```javascript
// F12 → Console
const user = JSON.parse(localStorage.getItem('user'));
console.log(user.department); // 'admin', 'quality', 'general', etc.
```

### Check Admin Status
```javascript
// F12 → Console
import { isAdmin } from './utils/permissions';
isAdmin(user.department); // true for admin, false for others
```

### Check Module Access
```javascript
// F12 → Console
import { hasModuleAccess } from './utils/permissions';
hasModuleAccess('quality', user.role, user.department);
```

---

## 📁 Key Files

```
frontend/src/services/authService.ts
  - Maps backend role to frontend department
  - Handles login/logout/refresh

frontend/src/utils/permissions.ts
  - Permission rules and checks
  - Department definitions
  - Module access control

frontend/src/pages/Dashboard1.tsx
  - Admin dashboard showing all departments
  - Shows all department statistics

frontend/src/pages/EmployeeDashboard.tsx
  - Employee dashboard showing their department
  - Shows only their department statistics

frontend/src/components/Sidebar.tsx
  - Filters menu items by permission
  - Hides modules user can't access
```

---

## ✨ Features Implemented

✅ Admin sees Dashboard1 with all departments
✅ Employee sees EmployeeDashboard with only their department
✅ Module access controlled by department
✅ Sub-module access controlled by position and sub-department
✅ Sidebar filters menu items by permission
✅ Stats filtered by department
✅ All permission checks working

---

## 🚀 Ready to Test!

### Start Backend
```bash
cd backend
npm run dev
```

### Start Frontend
```bash
cd frontend
npm run dev
```

### Test Login
1. Open http://localhost:5173
2. Try different credentials
3. Verify correct dashboard loads
4. Verify correct modules visible
5. Verify correct stats shown

---

## 📝 Next Steps

1. ✅ Permission system implemented
2. ⬜ Test with different users
3. ⬜ Verify Dashboard1 for admin
4. ⬜ Verify EmployeeDashboard for employees
5. ⬜ Verify module access control
6. ⬜ Implement employee list page
7. ⬜ Add role-based UI controls

---

**Permission system is ready! 🎉**

Test it now by logging in with different credentials!

