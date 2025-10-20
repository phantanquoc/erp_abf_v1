# 🧪 API Testing Guide

## 📌 Base URL
```
http://localhost:5000/api
```

---

## 🔐 Authentication Endpoints

### 1. Login
**Endpoint**: `POST /auth/login`

**Request**:
```json
{
  "email": "admin@example.com",
  "password": "admin123"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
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

**PowerShell Test**:
```powershell
$body = @{email='admin@example.com'; password='admin123'} | ConvertTo-Json
Invoke-WebRequest -Uri 'http://localhost:5000/api/auth/login' `
  -Method Post `
  -Headers @{'Content-Type'='application/json'} `
  -Body $body
```

---

### 2. Logout
**Endpoint**: `POST /auth/logout`

**Request**:
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Logout successful"
}
```

**PowerShell Test**:
```powershell
$body = @{refreshToken='YOUR_REFRESH_TOKEN'} | ConvertTo-Json
Invoke-WebRequest -Uri 'http://localhost:5000/api/auth/logout' `
  -Method Post `
  -Headers @{'Content-Type'='application/json'} `
  -Body $body
```

---

### 3. Refresh Token
**Endpoint**: `POST /auth/refresh-token`

**Request**:
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

## 👥 Employee Endpoints

### 1. Get All Employees
**Endpoint**: `GET /employees`

**Headers**:
```
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
```

**Query Parameters** (optional):
```
?page=1&limit=10&search=name
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": [
    {
      "id": "emp-001",
      "employee_code": "NV001",
      "full_name": "Nguyễn Văn An",
      "gender": "MALE",
      "phone_number": "0123456789",
      "department_id": "dept-001",
      "position_id": "pos-001",
      "base_salary": 10000000,
      "status": "ACTIVE"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5,
    "totalPages": 1
  }
}
```

---

### 2. Get Employee by ID
**Endpoint**: `GET /employees/:id`

**Headers**:
```
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
```

**Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "emp-001",
    "employee_code": "NV001",
    "full_name": "Nguyễn Văn An",
    "gender": "MALE",
    "phone_number": "0123456789",
    "department": {
      "id": "dept-001",
      "name": "Chất lượng"
    },
    "position": {
      "id": "pos-001",
      "name": "Nhân viên QC"
    },
    "base_salary": 10000000,
    "status": "ACTIVE"
  }
}
```

---

### 3. Create Employee
**Endpoint**: `POST /employees`

**Headers**:
```
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
```

**Request**:
```json
{
  "employee_code": "NV006",
  "full_name": "Trần Văn C",
  "gender": "MALE",
  "phone_number": "0987654321",
  "department_id": "dept-001",
  "position_id": "pos-001",
  "base_salary": 12000000,
  "status": "ACTIVE"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "message": "Employee created successfully",
  "data": {
    "id": "emp-006",
    "employee_code": "NV006",
    "full_name": "Trần Văn C",
    ...
  }
}
```

---

### 4. Update Employee
**Endpoint**: `PATCH /employees/:id`

**Headers**:
```
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
```

**Request**:
```json
{
  "full_name": "Trần Văn C Updated",
  "phone_number": "0987654322",
  "base_salary": 13000000
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Employee updated successfully",
  "data": {
    "id": "emp-006",
    "full_name": "Trần Văn C Updated",
    ...
  }
}
```

---

### 5. Delete Employee
**Endpoint**: `DELETE /employees/:id`

**Headers**:
```
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Employee deleted successfully"
}
```

---

## 🏢 Department Endpoints

### Get All Departments
**Endpoint**: `GET /departments`

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "dept-001",
      "code": "DEPT_QC",
      "name": "Chất lượng",
      "description": "Phòng ban chất lượng",
      "subDepartments": [
        {
          "id": "subdept-001",
          "code": "SUBDEPT_QC_MAIN",
          "name": "Kiểm tra chất lượng"
        }
      ],
      "employees": [...]
    }
  ]
}
```

---

## 📍 Position Endpoints

### Get All Positions
**Endpoint**: `GET /positions`

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": "pos-001",
      "code": "POS_QC_STAFF",
      "name": "Nhân viên QC",
      "level": "Junior",
      "description": "Nhân viên kiểm tra chất lượng",
      "employees": [...]
    }
  ]
}
```

---

## 🧪 PowerShell Test Script

```powershell
# 1. Login
$loginBody = @{email='admin@example.com'; password='admin123'} | ConvertTo-Json
$loginResponse = Invoke-WebRequest -Uri 'http://localhost:5000/api/auth/login' `
  -Method Post `
  -Headers @{'Content-Type'='application/json'} `
  -Body $loginBody

$loginData = $loginResponse.Content | ConvertFrom-Json
$accessToken = $loginData.data.accessToken
$refreshToken = $loginData.data.refreshToken

Write-Host "✅ Login successful"
Write-Host "Access Token: $accessToken"
Write-Host "Refresh Token: $refreshToken"

# 2. Get Employees
$employeesResponse = Invoke-WebRequest -Uri 'http://localhost:5000/api/employees' `
  -Method Get `
  -Headers @{
    'Content-Type'='application/json'
    'Authorization'="Bearer $accessToken"
  }

$employeesData = $employeesResponse.Content | ConvertFrom-Json
Write-Host "✅ Employees fetched: $($employeesData.data.Count) employees"

# 3. Logout
$logoutBody = @{refreshToken=$refreshToken} | ConvertTo-Json
$logoutResponse = Invoke-WebRequest -Uri 'http://localhost:5000/api/auth/logout' `
  -Method Post `
  -Headers @{'Content-Type'='application/json'} `
  -Body $logoutBody

Write-Host "✅ Logout successful"
```

---

## 🔑 Test Credentials

```
Email: admin@example.com
Password: admin123
```

---

## ⚠️ Error Responses

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Access denied"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## 📝 Notes

- All requests require `Content-Type: application/json` header
- Protected endpoints require `Authorization: Bearer TOKEN` header
- Tokens expire after 1 hour (access token) or 30 days (refresh token)
- Use refresh token to get new access token
- All timestamps are in ISO 8601 format

---

## 🎯 Quick Test Checklist

- [ ] Login with valid credentials
- [ ] Get all employees
- [ ] Get employee by ID
- [ ] Create new employee
- [ ] Update employee
- [ ] Delete employee
- [ ] Logout
- [ ] Try accessing with expired token
- [ ] Refresh token
- [ ] Try accessing with invalid token

---

**Happy testing! 🚀**

