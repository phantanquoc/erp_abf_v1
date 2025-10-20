# 🔗 Frontend-Backend Integration Complete

## ✅ Status: READY FOR LOGIN

Frontend và Backend đã được kết nối thành công!

---

## 🎯 Hoàn Thành

### Backend (Node.js/Express)
- ✅ Database: `data_abf` (PostgreSQL)
- ✅ Schemas: `auth` (users, roles, permissions) + `common` (employees, departments, etc.)
- ✅ API Endpoints:
  - `POST /api/auth/login` - Đăng nhập
  - `POST /api/auth/logout` - Đăng xuất
  - `POST /api/auth/refresh-token` - Làm mới token
  - `POST /api/auth/register` - Đăng ký
  - `GET /api/employees` - Danh sách nhân viên
  - `GET /api/departments` - Danh sách phòng ban
  - `GET /api/positions` - Danh sách vị trí
- ✅ Server: Running at `http://localhost:5000`

### Frontend (React/TypeScript)
- ✅ AuthContext - Quản lý trạng thái authentication
- ✅ AuthService - Gọi backend API
- ✅ ApiClient - HTTP client với token refresh tự động
- ✅ Login Page - Giao diện đăng nhập
- ✅ Protected Routes - Bảo vệ các trang cần authentication

---

## 🚀 Cách Chạy

### 1. Backend
```bash
cd backend
npm run dev
```
✅ Server chạy tại: `http://localhost:5000`

### 2. Frontend
```bash
cd frontend
npm run dev
```
✅ Frontend chạy tại: `http://localhost:5173` (hoặc port khác)

---

## 🔑 Test Credentials

| Email | Password | Role |
|-------|----------|------|
| admin@example.com | admin123 | ADMIN |
| an.nguyen@company.com | password123 | EMPLOYEE |
| binh.tran@company.com | password123 | EMPLOYEE |
| employee@example.com | password123 | EMPLOYEE |
| hr@example.com | password123 | EMPLOYEE |

---

## 📝 API Test

### Login (PowerShell)
```powershell
$body = @{email='admin@example.com'; password='admin123'} | ConvertTo-Json
Invoke-WebRequest -Uri 'http://localhost:5000/api/auth/login' `
  -Method Post `
  -Headers @{'Content-Type'='application/json'} `
  -Body $body
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc...",
    "user": {
      "id": "cmgye0ly7000auvu0gzzk6s95",
      "email": "admin@example.com",
      "firstName": "Admin",
      "lastName": "User",
      "role": "ADMIN"
    }
  }
}
```

---

## 🔄 Flow

### Login Flow
```
1. User enters email & password
2. Frontend validates input
3. Calls POST /api/auth/login
4. Backend validates credentials
5. Returns accessToken + refreshToken + user
6. Frontend stores in localStorage
7. Redirects to dashboard
```

### Logout Flow
```
1. User clicks logout
2. Calls POST /api/auth/logout
3. Backend deletes refresh token
4. Frontend clears localStorage
5. Redirects to login
```

### Token Refresh Flow
```
1. API returns 401 (token expired)
2. ApiClient detects 401
3. Calls POST /api/auth/refresh-token
4. Backend returns new accessToken
5. Retries original request
```

---

## 📁 Files Modified

### Backend
- `backend/.env` - Updated DATABASE_URL to data_abf
- `backend/prisma/schema.prisma` - Added @@schema() for auth & common
- `backend/src/routes/authRoutes.ts` - Login, logout, refresh endpoints
- `backend/src/controllers/authController.ts` - Auth logic
- `backend/src/services/authService.ts` - Auth service

### Frontend
- `frontend/src/services/authService.ts` - Updated to call backend API
- `frontend/src/services/apiClient.ts` - NEW: HTTP client with token refresh
- `frontend/src/contexts/AuthContext.tsx` - Already configured
- `frontend/src/pages/Login.tsx` - Already configured

---

## 🧪 Test in Browser

### Step 1: Open Frontend
```
http://localhost:5173
```

### Step 2: Click Login
```
Navigate to /login page
```

### Step 3: Enter Credentials
```
Email: admin@example.com
Password: admin123
```

### Step 4: Click Login Button
```
Should see:
✅ Loading spinner
✅ Success message
✅ Redirect to dashboard
✅ User info in header
```

### Step 5: Test Logout
```
Click user profile dropdown
Click "Logout"
Should see:
✅ Redirect to login page
✅ localStorage cleared
```

---

## 🔍 Debug

### Check localStorage
```javascript
// In browser console
localStorage.getItem('accessToken')
localStorage.getItem('refreshToken')
JSON.parse(localStorage.getItem('user'))
```

### Check Network
```
1. Open DevTools (F12)
2. Network tab
3. Login
4. See POST /api/auth/login
5. Check response
```

### Check Logs
```
Backend: npm run dev output
Frontend: Browser console (F12)
```

---

## 🛠️ Troubleshooting

### "Cannot POST /api/auth/login"
- ✅ Backend running? `npm run dev` in backend folder
- ✅ Port 5000? Check backend/.env
- ✅ API_BASE_URL correct? Check frontend authService.ts

### "CORS error"
- ✅ Backend CORS configured for http://localhost:3000
- ✅ If frontend on different port, update backend CORS
- ✅ Check backend/.env: `CORS_ORIGIN=http://localhost:3000`

### "Invalid email or password"
- ✅ Check credentials in table above
- ✅ Database seeded? `npm run prisma:seed`
- ✅ User exists? Check PgAdmin4

### "Token expired"
- ✅ Should refresh automatically
- ✅ Check browser console for errors
- ✅ If fails, redirects to login

---

## 📊 Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React)                         │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Login Page                                          │  │
│  │  ├─ Input: email, password                          │  │
│  │  └─ Button: Login                                   │  │
│  └──────────────────────────────────────────────────────┘  │
│                         ↓                                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  AuthContext                                         │  │
│  │  ├─ user: User | null                               │  │
│  │  ├─ isAuthenticated: boolean                        │  │
│  │  └─ login(): Promise<void>                          │  │
│  └──────────────────────────────────────────────────────┘  │
│                         ↓                                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  AuthService                                         │  │
│  │  ├─ login(credentials)                              │  │
│  │  ├─ logout()                                         │  │
│  │  └─ refreshToken()                                  │  │
│  └──────────────────────────────────────────────────────┘  │
│                         ↓                                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  ApiClient                                           │  │
│  │  ├─ get/post/patch/put/delete()                     │  │
│  │  └─ Auto token refresh on 401                       │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                         ↓ HTTP
┌─────────────────────────────────────────────────────────────┐
│                    Backend (Express)                        │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Routes                                              │  │
│  │  ├─ POST /api/auth/login                            │  │
│  │  ├─ POST /api/auth/logout                           │  │
│  │  └─ POST /api/auth/refresh-token                    │  │
│  └──────────────────────────────────────────────────────┘  │
│                         ↓                                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Controllers                                         │  │
│  │  └─ AuthController                                  │  │
│  └──────────────────────────────────────────────────────┘  │
│                         ↓                                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Services                                            │  │
│  │  └─ AuthService                                     │  │
│  └──────────────────────────────────────────────────────┘  │
│                         ↓                                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Database (PostgreSQL)                              │  │
│  │  ├─ auth.users                                      │  │
│  │  ├─ auth.refresh_tokens                            │  │
│  │  └─ auth.roles, auth.permissions                   │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 📚 Documentation

- `frontend/LOGIN_GUIDE.md` - Frontend login guide
- `backend/PGADMIN4_DATA_ABF_GUIDE.md` - Database viewing guide
- `backend/EMPLOYEE_API_GUIDE.md` - Employee API documentation
- `backend/PERMISSION_SYSTEM_GUIDE.md` - Permission system guide

---

## 🎯 Next Steps

1. ✅ Login/Logout API
2. ⬜ Test login in browser
3. ⬜ Implement role-based access control
4. ⬜ Create employee list page
5. ⬜ Create employee detail page
6. ⬜ Create employee form (create/edit)

---

## 📞 Quick Commands

```bash
# Backend
cd backend
npm run dev                    # Start server
npm run prisma:seed          # Seed database
npm run prisma:migrate       # Run migrations

# Frontend
cd frontend
npm run dev                    # Start frontend
npm run build                  # Build for production

# Database
# Open PgAdmin4: http://localhost:5050
# Database: data_abf
# Schemas: auth, common
```

---

**🎉 Ready to test login! Open http://localhost:5173 and try logging in!**

