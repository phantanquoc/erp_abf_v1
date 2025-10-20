# CRUD User Management Implementation Guide

## Overview
Đã triển khai hệ thống quản lý người dùng (CRUD) đầy đủ trong tab "Quản lý người dùng" của trang Quality Personnel. Hệ thống kết nối trực tiếp với database thông qua API backend.

## Files Created/Modified

### Frontend

#### 1. **frontend/src/components/UserManagement.tsx** (NEW)
- Component chính để quản lý người dùng
- Tính năng:
  - **Read**: Hiển thị danh sách người dùng từ database
  - **Create**: Tạo người dùng mới
  - **Update**: Chỉnh sửa thông tin người dùng
  - **Delete**: Xóa người dùng
  - **Toggle Status**: Khóa/Mở khóa tài khoản
  - **Search**: Tìm kiếm theo tên hoặc email

#### 2. **frontend/src/services/userService.ts** (NEW)
- Service để gọi API backend
- Methods:
  - `getAllUsers(page, limit)` - Lấy danh sách người dùng
  - `getUserById(id)` - Lấy chi tiết người dùng
  - `createUser(data)` - Tạo người dùng mới
  - `updateUser(id, data)` - Cập nhật người dùng
  - `deleteUser(id)` - Xóa người dùng

#### 3. **frontend/src/types/user.ts** (NEW)
- Type definitions cho User, CreateUserRequest, UpdateUserRequest

#### 4. **frontend/vite.config.ts** (MODIFIED)
- Thêm path aliases:
  - `@components` → `src/components`
  - `@services` → `src/services`
  - `@utils` → `src/utils`
  - `@types` → `src/types`
  - `@contexts` → `src/contexts`
  - `@hooks` → `src/hooks`
  - `@data` → `src/data`
  - `@schemas` → `src/schemas`

#### 5. **frontend/tsconfig.app.json** (MODIFIED)
- Thêm baseUrl và paths configuration để TypeScript nhận diện path aliases

### Backend

#### 1. **backend/src/services/userService.ts** (MODIFIED)
- Thêm method `createUser(data)` để tạo người dùng mới
- Hash password bằng bcryptjs
- Kiểm tra email đã tồn tại

#### 2. **backend/src/controllers/userController.ts** (MODIFIED)
- Thêm method `createUser(req, res)` để xử lý request tạo người dùng

#### 3. **backend/src/routes/userRoutes.ts** (MODIFIED)
- Thêm POST route `/api/users` để tạo người dùng mới
- Yêu cầu quyền ADMIN

## API Endpoints

### GET /api/users
- **Description**: Lấy danh sách người dùng
- **Auth**: Required (ADMIN)
- **Query Params**: 
  - `page` (default: 1)
  - `limit` (default: 10)
- **Response**:
```json
{
  "success": true,
  "data": {
    "data": [...],
    "total": 100,
    "page": 1,
    "limit": 10,
    "totalPages": 10
  }
}
```

### GET /api/users/:id
- **Description**: Lấy chi tiết người dùng
- **Auth**: Required (ADMIN)
- **Response**: User object

### POST /api/users
- **Description**: Tạo người dùng mới
- **Auth**: Required (ADMIN)
- **Body**:
```json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "role": "EMPLOYEE"
}
```

### PATCH /api/users/:id
- **Description**: Cập nhật người dùng
- **Auth**: Required (ADMIN)
- **Body**:
```json
{
  "firstName": "Jane",
  "lastName": "Smith",
  "role": "MANAGER",
  "isActive": true
}
```

### DELETE /api/users/:id
- **Description**: Xóa người dùng
- **Auth**: Required (ADMIN)

## Features

### 1. Danh sách người dùng
- Hiển thị tất cả người dùng từ database
- Phân trang (mặc định 100 người dùng)
- Loading state khi đang tải dữ liệu

### 2. Tìm kiếm
- Tìm kiếm theo tên (firstName, lastName) hoặc email
- Real-time search

### 3. Xem chi tiết
- Modal hiển thị thông tin đầy đủ của người dùng
- Hiển thị ngày tạo và cập nhật

### 4. Tạo người dùng
- Form modal để nhập thông tin
- Validation bắt buộc: email, password, firstName, lastName, role
- Kiểm tra email đã tồn tại
- Hash password trước khi lưu

### 5. Chỉnh sửa người dùng
- Form modal để cập nhật thông tin
- Email không thể chỉnh sửa
- Password không thể chỉnh sửa (chỉ tạo mới)

### 6. Khóa/Mở khóa
- Toggle status người dùng (isActive)
- Cập nhật trực tiếp từ bảng

### 7. Xóa người dùng
- Confirmation modal trước khi xóa
- Xóa vĩnh viễn từ database

### 8. Thông báo
- Success message khi thao tác thành công
- Error message khi có lỗi
- Auto-hide sau 3 giây

## User Roles

- **ADMIN**: Quản trị viên
- **MANAGER**: Quản lý
- **QC_STAFF**: Nhân viên QC
- **EMPLOYEE**: Nhân viên
- **HR**: Nhân sự

## Environment Variables

Frontend cần biến `VITE_API_URL`:
```
VITE_API_URL=http://localhost:3000/api
```

Nếu không set, mặc định sẽ dùng `http://localhost:3000/api`

## Usage

1. Truy cập tab "Quản lý người dùng" trong trang Quality Personnel
2. Danh sách người dùng sẽ tự động tải từ database
3. Sử dụng các nút để:
   - **Thêm mới**: Tạo người dùng mới
   - **Xem chi tiết**: Xem thông tin đầy đủ
   - **Chỉnh sửa**: Cập nhật thông tin
   - **Khóa/Mở khóa**: Thay đổi trạng thái
   - **Xóa**: Xóa người dùng

## Error Handling

- Email đã tồn tại: 409 Conflict
- User không tìm thấy: 404 Not Found
- Validation error: 400 Bad Request
- Server error: 500 Internal Server Error

## Security

- Tất cả endpoints yêu cầu authentication
- Chỉ ADMIN mới có thể quản lý người dùng
- Password được hash bằng bcryptjs
- Token được lưu trong localStorage

## Next Steps

1. Thêm pagination UI (hiện tại load 100 users)
2. Thêm filter theo role, status
3. Thêm export Excel
4. Thêm import CSV
5. Thêm reset password functionality
6. Thêm audit log cho các thao tác

