# Logo Files

## Hướng dẫn thay thế logo:

1. **Thay thế file logo.svg** bằng logo thực của công ty
   - Kích thước khuyến nghị: 60x60px hoặc tỷ lệ vuông
   - Định dạng: SVG, PNG, JPG đều được hỗ trợ

2. **Nếu sử dụng file PNG/JPG:**
   - Đặt tên file là `logo.png` hoặc `logo.jpg`
   - Cập nhật đường dẫn trong file `src/components/Layout.tsx`
   - Thay đổi từ `src="/logo.svg"` thành `src="/logo.png"`

3. **Kích thước hiển thị:**
   - Hiện tại được set là 48x48px (h-12 w-12)
   - Có thể điều chỉnh trong class CSS: `h-12 w-12` -> `h-16 w-16` (64px)

## File hiện tại:
- `logo.svg` - Logo placeholder màu xanh với chữ "AB"
