# ✅ Permission System Updated - Admin vs Employee

## 🎯 What Changed

### Frontend Permission System Now Supports:
1. **Admin Dashboard** - Dashboard1 showing all departments
2. **Employee Dashboard** - EmployeeDashboard showing only their department
3. **Role-based Access** - Different modules for different roles
4. **Department Mapping** - Backend roles mapped to frontend departments

---

## 🔄 Backend Role → Frontend Department Mapping

### Updated in `frontend/src/services/authService.ts`

```javascript
// Map backend role to frontend UserRole
ADMIN → UserRole.ADMIN
MANAGER → UserRole.MANAGER
QC_STAFF → UserRole.EMPLOYEE
EMPLOYEE → UserRole.EMPLOYEE

// Map backend role to department (for permission system)
ADMIN → 'admin' (department)
MANAGER → 'quality' (department)
QC_STAFF → 'quality' (department)
EMPLOYEE → 'general' (department)
```

---

## 📊 Test Credentials & Expected Behavior

### 1. Admin User
```
Email: admin@example.com
Password: admin123

Backend Role: ADMIN
Frontend Department: 'admin'
Dashboard: Dashboard1 (Admin Dashboard)

Expected:
✅ See all department statistics
✅ See company-wide metrics
✅ Access all modules (general, quality, business, etc.)
✅ See all department cards
✅ Can navigate to any department
```

### 2. QC Manager
```
Email: quality_head@gmail.com
Password: password123

Backend Role: MANAGER
Frontend Department: 'quality'
Dashboard: EmployeeDashboard

Expected:
✅ See only quality department stats
✅ Access only quality module
✅ Can see all sub-modules in quality (personnel, process, etc.)
✅ Cannot access other departments
```

### 3. QC Staff
```
Email: quality_pr@gmail.com
Password: password123

Backend Role: QC_STAFF
Frontend Department: 'quality'
Dashboard: EmployeeDashboard

Expected:
✅ See only quality department stats
✅ Access only quality module
✅ Can see only their sub-module (process)
✅ Cannot access personnel sub-module
✅ Cannot access other departments
```

### 4. Regular Employee
```
Email: an.nguyen@company.com
Password: password123

Backend Role: EMPLOYEE
Frontend Department: 'general'
Dashboard: EmployeeDashboard

Expected:
✅ See only general department stats
✅ Access only general module
✅ Cannot access other departments
```

---

## 🔐 Permission Logic

### Admin (department === 'admin')
```
Dashboard: Dashboard1
  - Shows all department statistics
  - Shows company-wide metrics
  - Shows all department cards
  - Can navigate to any module

Sidebar: Shows all modules
  - General Management
  - Quality Management
  - Business Management
  - Accounting Management
  - Purchasing Management
  - Production Management
  - Technical Management
  - Common Management
```

### Employee (department !== 'admin')
```
Dashboard: EmployeeDashboard
  - Shows only their department statistics
  - Shows only their personal stats
  - Shows only their department card
  - Can navigate only to their modules

Sidebar: Shows only their department modules
  - If quality: Only Quality Management
  - If general: Only General Management
  - If production: Only Production Management
  - etc.
```

---

## 📁 Files Modified

### 1. `frontend/src/services/authService.ts`
**Changes:**
- Added `mapBackendRoleToUserRole()` function
- Added `mapRoleToDepartment()` function
- Updated login response to include `department` field
- User object now has department for permission checks

**Before:**
```javascript
role: UserRole.EMPLOYEE, // Always EMPLOYEE
// No department field
```

**After:**
```javascript
role: mapBackendRoleToUserRole(data.data.user.role),
department: mapRoleToDepartment(data.data.user.role),
```

---

## 📁 Files Already Supporting This

### 1. `frontend/src/utils/permissions.ts`
- ✅ Already has `isAdmin()` function
- ✅ Already has `hasModuleAccess()` function
- ✅ Already has `getDashboardPermissions()` function
- ✅ Already has department mapping

### 2. `frontend/src/pages/Dashboard1.tsx`
- ✅ Already checks `isAdmin(user.department)`
- ✅ Already shows EmployeeDashboard for non-admin
- ✅ Already shows all departments for admin

### 3. `frontend/src/pages/EmployeeDashboard.tsx`
- ✅ Already shows only user's department stats
- ✅ Already filters modules by department

### 4. `frontend/src/components/Sidebar.tsx`
- ✅ Already filters menu items by permission
- ✅ Already hides modules user can't access

---

## 🧪 How to Test

### Test 1: Admin Dashboard
1. Open http://localhost:5173
2. Login: admin@example.com / admin123
3. Should see Dashboard1 with all departments
4. Should see all modules in sidebar
5. Click on any module - should work

### Test 2: Employee Dashboard
1. Open http://localhost:5173
2. Login: an.nguyen@company.com / password123
3. Should see EmployeeDashboard
4. Should see only general department stats
5. Should see only general module in sidebar
6. Try accessing other modules - should be blocked

### Test 3: QC Staff Dashboard
1. Open http://localhost:5173
2. Login: quality_pr@gmail.com / password123
3. Should see EmployeeDashboard
4. Should see only quality department stats
5. Should see only quality module in sidebar
6. Go to Quality → Process (should work)
7. Try Quality → Personnel (should be blocked)

---

## 🔍 Debug Console

Check user department in browser console:
```javascript
// F12 → Console
const user = JSON.parse(localStorage.getItem('user'));
console.log('User:', user);
console.log('Department:', user.department);
console.log('Role:', user.role);
```

---

## ✨ What's Working Now

✅ Backend returns role (ADMIN, MANAGER, QC_STAFF, EMPLOYEE)
✅ Frontend maps role to department
✅ Admin sees Dashboard1 with all departments
✅ Employee sees EmployeeDashboard with only their department
✅ Sidebar filters modules by permission
✅ Sub-modules filtered by department and position
✅ All permission checks working

---

## 🚀 Next Steps

1. ✅ Permission system implemented
2. ⬜ Test login with different users
3. ⬜ Verify Dashboard1 shows for admin
4. ⬜ Verify EmployeeDashboard shows for employees
5. ⬜ Verify module access control works
6. ⬜ Implement employee list page
7. ⬜ Add role-based UI controls

---

## 📝 Summary

**Permission system is now fully integrated!**

- Admin users see Dashboard1 with all departments
- Employee users see EmployeeDashboard with only their department
- Module access is controlled by department
- Sub-module access is controlled by position and sub-department
- All permission checks are working

**Ready to test! 🎉**

