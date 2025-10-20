# 🚀 Quick Start Guide

## ⚡ 5 Phút Để Chạy Hệ Thống

### Step 1: Khởi Động Backend (Terminal 1)
```bash
cd backend
npm run dev
```
✅ Chờ đến khi thấy: `🚀 Server is running on http://localhost:5000`

### Step 2: Khởi Động Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```
✅ Chờ đến khi thấy: `Local: http://localhost:5173`

### Step 3: Mở Browser
```
http://localhost:5173
```

### Step 4: Đăng Nhập
```
Email: admin@example.com
Password: admin123
```

### Step 5: Thành Công! 🎉
```
Bạn sẽ thấy dashboard
```

---

## 🔑 Test Accounts

```
┌─────────────────────────────────────────────────────┐
│ Email                    │ Password      │ Role    │
├─────────────────────────────────────────────────────┤
│ admin@example.com        │ admin123      │ ADMIN   │
│ an.nguyen@company.com    │ password123   │ EMPLOYEE│
│ binh.tran@company.com    │ password123   │ EMPLOYEE│
│ employee@example.com     │ password123   │ EMPLOYEE│
│ hr@example.com           │ password123   │ EMPLOYEE│
└─────────────────────────────────────────────────────┘
```

---

## 📊 Database

### View Data in PgAdmin4
```
1. Open: http://localhost:5050
2. Database: data_abf
3. Schemas: auth, common
4. Tables: users, employees, departments, etc.
```

### Database Credentials
```
Host: localhost
Port: 5432
Database: data_abf
Username: postgres
Password: anbinh58
```

---

## 🔄 API Endpoints

### Authentication
```
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/refresh-token
POST /api/auth/register
```

### Employees
```
GET /api/employees
GET /api/employees/:id
POST /api/employees
PATCH /api/employees/:id
DELETE /api/employees/:id
```

### Departments
```
GET /api/departments
GET /api/departments/:id
POST /api/departments
PATCH /api/departments/:id
DELETE /api/departments/:id
```

### Positions
```
GET /api/positions
GET /api/positions/:id
POST /api/positions
PATCH /api/positions/:id
DELETE /api/positions/:id
```

---

## 🛠️ Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is in use
# Kill process on port 5000 or change PORT in .env
```

### Frontend won't connect to backend
```bash
# Check CORS_ORIGIN in backend/.env
# Should be: http://localhost:3000 or http://localhost:5173
```

### Login fails
```bash
# Check database is seeded
cd backend
npm run prisma:seed

# Check user exists in database
# Open PgAdmin4 and check auth.users table
```

### CORS error
```bash
# Update backend/.env
CORS_ORIGIN=http://localhost:5173
# Restart backend
```

---

## 📁 Project Structure

```
erp_test/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   └── index.ts
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   └── Login.tsx
│   │   ├── contexts/
│   │   │   └── AuthContext.tsx
│   │   ├── services/
│   │   │   ├── authService.ts
│   │   │   └── apiClient.ts
│   │   └── App.tsx
│   └── vite.config.ts
│
└── docs/
    ├── FRONTEND_BACKEND_INTEGRATION.md
    ├── LOGIN_GUIDE.md
    └── QUICK_START.md
```

---

## 📚 Documentation

| File | Purpose |
|------|---------|
| `FRONTEND_BACKEND_INTEGRATION.md` | Complete integration guide |
| `frontend/LOGIN_GUIDE.md` | Frontend login guide |
| `backend/PGADMIN4_DATA_ABF_GUIDE.md` | Database viewing guide |
| `backend/EMPLOYEE_API_GUIDE.md` | Employee API docs |
| `backend/PERMISSION_SYSTEM_GUIDE.md` | Permission system docs |

---

## 🎯 What's Working

✅ Backend API (Express.js)
✅ Database (PostgreSQL with auth & common schemas)
✅ Authentication (Login/Logout/Token Refresh)
✅ Frontend (React with AuthContext)
✅ API Client (with auto token refresh)
✅ Protected Routes
✅ User Roles & Permissions

---

## 🚀 Next Steps

1. Test login in browser
2. Implement employee list page
3. Implement employee detail page
4. Implement employee form (create/edit)
5. Add role-based access control to UI
6. Implement other features

---

## 💡 Tips

### Check Backend Logs
```bash
# Terminal where backend is running
# Look for errors or API calls
```

### Check Frontend Console
```
F12 → Console
Look for errors or API responses
```

### Check Network Requests
```
F12 → Network
Click Login
See POST /api/auth/login request
Check response data
```

### Check Database
```
Open PgAdmin4: http://localhost:5050
Database: data_abf
Check auth.users, auth.roles, common.employees
```

---

## 🔐 Security Notes

- ✅ Passwords hashed with bcrypt
- ✅ JWT tokens for authentication
- ✅ Refresh token rotation
- ✅ CORS configured
- ✅ Input validation
- ✅ Role-based access control

---

## 📞 Support

If you encounter issues:

1. **Backend won't start**
   - Check port 5000 is available
   - Check .env file
   - Check database connection

2. **Login fails**
   - Check credentials
   - Check database is seeded
   - Check user exists in database

3. **CORS error**
   - Check CORS_ORIGIN in backend/.env
   - Restart backend

4. **Token issues**
   - Check localStorage in browser
   - Check token expiration
   - Try refreshing page

---

## 🎉 You're Ready!

```
Backend: http://localhost:5000
Frontend: http://localhost:5173
Database: http://localhost:5050 (PgAdmin4)

Login with:
Email: admin@example.com
Password: admin123
```

**Happy coding! 🚀**

