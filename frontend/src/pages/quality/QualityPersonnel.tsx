import React, { useState } from 'react';
import {
  Users,
  FileText,
  Star,
  DollarSign,
  Plus,
  Search,
  Filter,
  Download,
  Edit,
  Eye,
  Trash2,
  Award,
  Lock
} from 'lucide-react';
import UserManagement from '@components/UserManagement';

const QualityPersonnel = () => {
  const [activeTab, setActiveTab] = useState<'employees' | 'responsibilities' | 'evaluations' | 'inspections' | 'payroll' | 'salaries' | 'users'>('employees');

  // Dữ liệu mẫu cho DANH SÁCH NHÂN VIÊN
  const employeeData = [
    {
      id: 1,
      maNhanVien: 'NV001',
      hoTen: 'Nguyễn Văn An',
      gioiTinh: 'Nam',
      ngaySinh: '1990-05-15',
      soDienThoai: '0901234567',
      email: 'an.nguyen@company.com',
      diaChi: '123 Nguyễn Văn Linh, Q.7, TP.HCM',
      chucVu: 'Nhân viên QC',
      phongBan: 'Chất lượng',
      ngayVaoLam: '2022-01-15',
      trangThai: 'Đang làm việc',
      loaiHopDong: 'Chính thức',
      mucLuong: 15000000,
      trinhDoHocVan: 'Đại học',
      chuyenMon: 'Kiểm tra chất lượng thực phẩm',
      kiNangDacBiet: 'HACCP, ISO 22000',
      ghiChu: 'Nhân viên tích cực, có kinh nghiệm'
    },
    {
      id: 2,
      maNhanVien: 'NV002',
      hoTen: 'Trần Thị Bình',
      gioiTinh: 'Nữ',
      ngaySinh: '1992-08-20',
      soDienThoai: '0902345678',
      email: 'binh.tran@company.com',
      diaChi: '456 Lê Văn Việt, Q.9, TP.HCM',
      chucVu: 'Trưởng nhóm QC',
      phongBan: 'Chất lượng',
      ngayVaoLam: '2021-03-10',
      trangThai: 'Đang làm việc',
      loaiHopDong: 'Chính thức',
      mucLuong: 20000000,
      trinhDoHocVan: 'Thạc sĩ',
      chuyenMon: 'Quản lý chất lượng',
      kiNangDacBiet: 'Six Sigma, Lean Manufacturing',
      ghiChu: 'Lãnh đạo tốt, có tầm nhìn'
    }
  ];

  // Dữ liệu mẫu cho DANH SÁCH TRÁCH NHIỆM
  const responsibilityData = [
    {
      id: 1,
      stt: 1,
      maTrachNhiem: 'TN01',
      viTri: 'Nhân viên QC',
      tenNhanVienThucHien: 'Nguyễn Văn An',
      ngayThucHien: '2024-01-01',
      ngayChinhSua: '2024-03-15',
      nguoiDuyet: 'Trần Thị Bình',
      hoatDong: 'Tạo mới, Chỉnh sửa, Xem chi tiết'
    },
    {
      id: 2,
      stt: 2,
      maTrachNhiem: 'TN02',
      viTri: 'Trưởng nhóm QC',
      tenNhanVienThucHien: 'Trần Thị Bình',
      ngayThucHien: '2024-01-01',
      ngayChinhSua: '2024-03-20',
      nguoiDuyet: 'Lê Văn Cường',
      hoatDong: 'Tạo mới, Chỉnh sửa, Xem chi tiết'
    },
    {
      id: 3,
      stt: 3,
      maTrachNhiem: 'TN03',
      viTri: 'Nhân viên sản xuất',
      tenNhanVienThucHien: 'Hoàng Văn E',
      ngayThucHien: '2024-02-01',
      ngayChinhSua: '2024-03-10',
      nguoiDuyet: 'Phạm Thị D',
      hoatDong: 'Tạo mới, Chỉnh sửa, Xem chi tiết'
    }
  ];

  // Dữ liệu mẫu cho ĐÁNH GIÁ NHÂN VIÊN
  const evaluationData = [
    {
      id: 1,
      stt: 1,
      trachNhiem: 'Thực hiện đúng chỉ thương của Giám Độc nhà máy quy định',
      tyTrongCongViec: 5,
      mucLuongTheoItTrong: 190000,
      tieuChiDatTheoIi: 100,
      danhGiaHieuQuaCong: 100,
      kpiThucNhanTheoIi: 190000,
      caNhanTuDanhGia: 190000,
      capTren1: '',
      capTren2: ''
    },
    {
      id: 2,
      stt: 2,
      trachNhiem: 'Kiểm soát đảm bảo sản lượng, thông kế và phần bổ sung sản xuất',
      tyTrongCongViec: 40,
      mucLuongTheoItTrong: 1620000,
      tieuChiDatTheoIi: 100,
      danhGiaHieuQuaCong: 20,
      kpiThucNhanTheoIi: 304000,
      caNhanTuDanhGia: 304000,
      capTren1: '',
      capTren2: ''
    },
    {
      id: 3,
      stt: 3,
      trachNhiem: 'Xây dựng định mức nguyên vật liệu dùng trong sản xuất',
      tyTrongCongViec: 20,
      mucLuongTheoItTrong: 760000,
      tieuChiDatTheoIi: 100,
      danhGiaHieuQuaCong: 100,
      kpiThucNhanTheoIi: 760000,
      caNhanTuDanhGia: 760000,
      capTren1: '',
      capTren2: ''
    },
    {
      id: 4,
      stt: 4,
      trachNhiem: 'Xây dựng tiêu liêu kỹ năng theo tác',
      tyTrongCongViec: 15,
      mucLuongTheoItTrong: 570000,
      tieuChiDatTheoIi: 100,
      danhGiaHieuQuaCong: 60,
      kpiThucNhanTheoIi: 342000,
      caNhanTuDanhGia: 342000,
      capTren1: '',
      capTren2: ''
    },
    {
      id: 5,
      stt: 5,
      trachNhiem: 'Xây dựng tiêu liêu năng suất lao động',
      tyTrongCongViec: 15,
      mucLuongTheoItTrong: 570000,
      tieuChiDatTheoIi: 100,
      danhGiaHieuQuaCong: 100,
      kpiThucNhanTheoIi: 570000,
      caNhanTuDanhGia: 570000,
      capTren1: '',
      capTren2: ''
    },
    {
      id: 6,
      stt: 6,
      trachNhiem: 'Theo sát chi đạo của cấp trên',
      tyTrongCongViec: 5,
      mucLuongTheoItTrong: 190000,
      tieuChiDatTheoIi: 100,
      danhGiaHieuQuaCong: 100,
      kpiThucNhanTheoIi: 190000,
      caNhanTuDanhGia: 190000,
      capTren1: 'Xác nhận 1',
      capTren2: 'Xác nhận 2'
    }
  ];

  // Dữ liệu mẫu cho DANH SÁCH KIỂM TRA NỘI BỘ
  const inspectionData = [
    {
      id: 1,
      stt: 1,
      maViPham: 'VP001',
      ngayKiemTra: '2024-03-15',
      maKyHoachKiemTra: 'KH001',
      maNhanVienPhamLoi: 'NV001',
      tenNhanVienPhamLoi: 'Nguyễn Văn An',
      loaiViPham: 'Vi phạm quy định',
      noiDungPhamLoi: 'Vi phạm quy định, Vi phạm về quản lý',
      mucDo: 'Đặc biệt nghiêm trọng, Nghiêm trọng, Trung bình, Nhẹ',
      phamLoiLan: 1,
      nguoiKiemTra: 'Trần Thị Bình',
      maNguoiKiemTraChung: 'NV002',
      nguoiKiemTraChung: 'Lê Văn Cường',
      hoatDong: 'Tạo mới, Xác nhận, Chỉnh sửa, Xem chi tiết'
    }
  ];

  // Dữ liệu mẫu cho BẢNG TÍNH LƯƠNG
  const payrollData = [
    {
      id: 1,
      stt: 1,
      maNhanVien: 'NV001',
      tenNhanVien: 'Nguyễn Văn An',
      chucVu: 'Nhân viên QC',
      thangNam: '03/2024',
      luongCoBan: 15000000,
      phuCapChucVu: 1000000,
      phuCapKhac: 500000,
      thuongKPI: 2000000,
      thuongDuAn: 0,
      tongThuNhap: 18500000,
      baoHiemXaHoi: 1110000,
      baoHiemYTe: 277500,
      baoHiemThatNghiep: 185000,
      thueThuNhapCaNhan: 850000,
      tongKhauTru: 2422500,
      thucLinh: 16077500,
      soNgayLam: 22,
      soNgayNghi: 0,
      soGioLamThem: 8
    },
    {
      id: 2,
      stt: 2,
      maNhanVien: 'NV002',
      tenNhanVien: 'Trần Thị Bình',
      chucVu: 'Trưởng nhóm QC',
      thangNam: '03/2024',
      luongCoBan: 20000000,
      phuCapChucVu: 3000000,
      phuCapKhac: 1000000,
      thuongKPI: 3000000,
      thuongDuAn: 2000000,
      tongThuNhap: 29000000,
      baoHiemXaHoi: 1740000,
      baoHiemYTe: 435000,
      baoHiemThatNghiep: 290000,
      thueThuNhapCaNhan: 2150000,
      tongKhauTru: 4615000,
      thucLinh: 24385000,
      soNgayLam: 22,
      soNgayNghi: 0,
      soGioLamThem: 12
    }
  ];

  // Dữ liệu mẫu cho BẢNG LƯƠNG NHÂN VIÊN (NGHIỆP VỤ)
  const salaryData = [
    {
      id: 1,
      stt: 1,
      viTri: 'Trưởng bộ phận',
      luongCoBan: 12000000,
      kpiCongThem: 0,
      hocViec: 0,
      trungCap: 0,
      nangCao: 20000000,
      lanhNghe: 25000000,
      chuyenNghiep: 0
    },
    {
      id: 2,
      stt: 2,
      viTri: 'Trưởng phòng',
      luongCoBan: 8000000,
      kpiCongThem: 0,
      hocViec: 0,
      trungCap: 0,
      nangCao: 15000000,
      lanhNghe: 19000000,
      chuyenNghiep: 0
    },
    {
      id: 3,
      stt: 3,
      viTri: 'Tó trưởng',
      luongCoBan: 6000000,
      kpiCongThem: 0,
      hocViec: 0,
      trungCap: 0,
      nangCao: 12000000,
      lanhNghe: 14000000,
      chuyenNghiep: 0
    },
    {
      id: 4,
      stt: 4,
      viTri: 'Nhân viên văn phòng',
      luongCoBan: 6000000,
      kpiCongThem: 0,
      hocViec: 5000000,
      trungCap: 6000000,
      nangCao: 8000000,
      lanhNghe: 9000000,
      chuyenNghiep: 11000000
    },
    {
      id: 5,
      stt: 5,
      viTri: 'Nhân viên kỹ thuật',
      luongCoBan: 6000000,
      kpiCongThem: 0,
      hocViec: 6000000,
      trungCap: 8000000,
      nangCao: 9000000,
      lanhNghe: 10000000,
      chuyenNghiep: 12000000
    },
    {
      id: 6,
      stt: 6,
      viTri: 'Nhân viên sản xuất nữ',
      luongCoBan: 3450000,
      kpiCongThem: 0,
      hocViec: 5000000,
      trungCap: 6000000,
      nangCao: 7000000,
      lanhNghe: 8000000,
      chuyenNghiep: 9000000
    },
    {
      id: 7,
      stt: 7,
      viTri: 'Nhân viên sản xuất nam',
      luongCoBan: 3450000,
      kpiCongThem: 0,
      hocViec: 5000000,
      trungCap: 6500000,
      nangCao: 8000000,
      lanhNghe: 9000000,
      chuyenNghiep: 10000000
    },
    {
      id: 8,
      stt: 8,
      viTri: 'Nhân viên vận lô hơi',
      luongCoBan: 3450000,
      kpiCongThem: 0,
      hocViec: 5000000,
      trungCap: 7000000,
      nangCao: 8500000,
      lanhNghe: 9500000,
      chuyenNghiep: 10000000
    },
    {
      id: 9,
      stt: 9,
      viTri: 'Nhân viên vận hành máy chiên',
      luongCoBan: 3450000,
      kpiCongThem: 0,
      hocViec: 5000000,
      trungCap: 7000000,
      nangCao: 9000000,
      lanhNghe: 10000000,
      chuyenNghiep: 11000000
    },
    {
      id: 10,
      stt: 10,
      viTri: 'Nhân viên vận hành máy rửa',
      luongCoBan: 3450000,
      kpiCongThem: 0,
      hocViec: 5000000,
      trungCap: 7000000,
      nangCao: 9000000,
      lanhNghe: 10000000,
      chuyenNghiep: 11000000
    },
    {
      id: 11,
      stt: 11,
      viTri: 'Nhân viên đâm báo vệ sinh',
      luongCoBan: 3450000,
      kpiCongThem: 0,
      hocViec: 0,
      trungCap: 8000000,
      nangCao: 7000000,
      lanhNghe: 8000000,
      chuyenNghiep: 9000000
    }
  ];

  // State for modals
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [isResponsibilityModalOpen, setIsResponsibilityModalOpen] = useState(false);
  const [responsibilityFormData, setResponsibilityFormData] = useState({
    tenNhanVienThucHien: '',
    hienThiKhiDangNhap: '',
    viTri: ''
  });
  const [responsibilityItems, setResponsibilityItems] = useState<Array<{id: number, nhiemVu: string, tyTrong: string}>>([
    { id: 1, nhiemVu: '', tyTrong: '' }
  ]);
  const [nextItemId, setNextItemId] = useState(2);

  const openDetailModal = (item: any) => {
    setSelectedItem(item);
    setIsDetailModalOpen(true);
  };

  const closeDetailModal = () => {
    setIsDetailModalOpen(false);
    setSelectedItem(null);
  };

  const tabs = [
    { id: 'employees', name: 'DANH SÁCH NHÂN VIÊN', icon: <Users className="w-4 h-4" />, count: employeeData.length },
    { id: 'responsibilities', name: 'DANH SÁCH TRÁCH NHIỆM', icon: <FileText className="w-4 h-4" />, count: responsibilityData.length },
    { id: 'evaluations', name: 'ĐÁNH GIÁ NHÂN VIÊN', icon: <Star className="w-4 h-4" />, count: evaluationData.length },
    { id: 'inspections', name: 'DANH SÁCH KIỂM TRA NỘI BỘ', icon: <FileText className="w-4 h-4" />, count: inspectionData.length },
    { id: 'payroll', name: 'BẢNG TÍNH LƯƠNG', icon: <DollarSign className="w-4 h-4" />, count: payrollData.length },
    { id: 'salaries', name: 'BẢNG LƯƠNG NHÂN VIÊN', icon: <DollarSign className="w-4 h-4" />, count: salaryData.length },
    { id: 'users', name: 'QUẢN LÝ USER', icon: <Lock className="w-4 h-4" />, count: 0 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center">
            <Users className="w-8 h-8 text-blue-600 mr-3" />
            Phòng chất lượng nhân sự
          </h1>
          <p className="text-gray-600">Quản lý nhân viên, trách nhiệm, đánh giá và lương bổng</p>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* Tổng quan nhân viên */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <Users className="w-5 h-5 text-blue-600 mr-2" />
              Tổng quan nhân viên
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Tổng nhân viên</span>
                <span className="text-lg font-bold text-blue-600">{employeeData.length}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Nhân viên chính thức</span>
                <span className="text-lg font-bold text-green-600">
                  {employeeData.filter(item => item.trangThai === 'Đang làm việc').length}
                </span>
              </div>
                            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Nhân viên thử việc</span>
                <span className="text-lg font-bold text-green-600">
                  {employeeData.filter(item => item.trangThai === 'Đang làm việc').length}
                </span>
              </div>
            </div>
          </div>

          {/* Tổng quan trách nhiệm */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <FileText className="w-5 h-5 text-green-600 mr-2" />
              Tổng quan trách nhiệm
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Tổng trách nhiệm</span>
                <span className="text-lg font-bold text-green-600">{responsibilityData.length}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Đang thực hiện</span>
                <span className="text-lg font-bold text-blue-600">
                  {responsibilityData.filter(item => item.trangThai === 'Đang thực hiện').length}
                </span>
              </div>
            </div>
          </div>

          {/* Tổng quan đánh giá */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <Star className="w-5 h-5 text-yellow-600 mr-2" />
              Tổng quan đánh giá
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Đã đánh giá</span>
                <span className="text-lg font-bold text-yellow-600">{evaluationData.length}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Xuất sắc</span>
                <span className="text-lg font-bold text-green-600">
                  {evaluationData.filter(item => item.xepLoai === 'Xuất sắc').length}
                </span>
              </div>
            </div>
          </div>

          {/* Tổng quan lương */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <DollarSign className="w-5 h-5 text-purple-600 mr-2" />
              Tổng quan lương
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Đã tính lương</span>
                <span className="text-lg font-bold text-purple-600">{salaryData.length}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Tổng chi</span>
                <span className="text-lg font-bold text-green-600">
                  {(salaryData.reduce((sum, item) => sum + item.thucLinh, 0) / 1000000).toFixed(1)}M
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.icon}
                  {tab.name}
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    activeTab === tab.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Action Bar */}
        <div className="mb-6 bg-white rounded-lg shadow-sm p-4">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Tìm kiếm..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
                <Filter className="h-4 w-4" />
                Lọc
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                <Download className="h-4 w-4" />
                Xuất Excel
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                <Plus className="h-4 w-4" />
                Thêm mới
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-sm">
          {/* DANH SÁCH NHÂN VIÊN */}
          {activeTab === 'employees' && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mã NV</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Họ tên</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Chức vụ</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phòng ban</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Điện thoại</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trạng thái</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hoạt động</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {employeeData.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-blue-600">{item.maNhanVien}</td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{item.hoTen}</td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{item.chucVu}</td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{item.phongBan}</td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{item.soDienThoai}</td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">{item.email}</td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          item.trangThai === 'Đang làm việc' ? 'bg-green-100 text-green-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {item.trangThai}
                        </span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openDetailModal(item)}
                            className="text-blue-600 hover:text-blue-800"
                            title="Xem chi tiết"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="text-green-600 hover:text-green-800" title="Chỉnh sửa">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-800" title="Xóa">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* DANH SÁCH TRÁCH NHIỆM */}
          {activeTab === 'responsibilities' && (
            <div>
              <div className="p-4 border-b border-gray-200 flex justify-end">
                <button
                  onClick={() => setIsResponsibilityModalOpen(true)}
                  className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                  Tạo trách nhiệm
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-400">
                  <thead>
                    <tr className="bg-blue-200 border-b-2 border-gray-400">
                      <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-12">STT</th>
                      <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-20">Mã trách nhiệm</th>
                      <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Vị trí</th>
                      <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-32">Tên nhân viên thực hiện</th>
                      <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Ngày thực hiện</th>
                      <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Ngày chính sửa</th>
                      <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Người duyệt</th>
                      <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 w-20">Hoạt động</th>
                    </tr>
                  </thead>
                  <tbody>
                    {responsibilityData.map((item) => (
                      <tr key={item.id} className="border-b border-gray-400 bg-white hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.stt}</td>
                        <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center font-medium text-blue-600">{item.maTrachNhiem}</td>
                        <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.viTri}</td>
                        <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400">{item.tenNhanVienThucHien}</td>
                        <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.ngayThucHien}</td>
                        <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.ngayChinhSua}</td>
                        <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400">{item.nguoiDuyet}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => openDetailModal(item)}
                              className="text-blue-600 hover:text-blue-800"
                              title="Xem chi tiết"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="text-green-600 hover:text-green-800" title="Chỉnh sửa">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="text-red-600 hover:text-red-800" title="Xóa">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ĐÁNH GIÁ NHÂN VIÊN */}
          {activeTab === 'evaluations' && (
            <div className="overflow-x-auto">
              <div className="text-center py-4 bg-blue-100 font-bold text-lg">BẢNG ĐÁNH GIÁ NHÂN VIÊN</div>
              <table className="w-full border-collapse border border-gray-400">
                <thead>
                  <tr className="bg-blue-300 border-b-2 border-gray-400">
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-12">STT</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-48">Trách nhiệm</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 bg-blue-400 text-white w-20">Tỷ trọng công việc (%)</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 bg-red-500 text-white w-24">Mức lương theo tỷ trọng công việc (VNĐ)</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-20">% tối đa theo ii trong công việc (%)</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Đánh giá hiệu quả công việc theo ii trong công việc (%)</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 bg-red-500 text-white w-24">KPI thực nhận theo ii trong đánh giá (VNĐ)</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Cá nhân tự đánh giá</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Cấp trên 1</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 w-24">Cấp trên 2</th>
                  </tr>
                </thead>
                <tbody>
                  {evaluationData.map((item) => (
                    <tr key={item.id} className="border-b border-gray-400 bg-white hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center font-medium">{item.stt}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400">{item.trachNhiem}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center font-medium">{item.tyTrongCongViec}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-medium bg-red-100">
                        {item.mucLuongTheoItTrong.toLocaleString('vi-VN')}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center font-medium">{item.tieuChiDatTheoIi}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center font-medium">{item.danhGiaHieuQuaCong}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-medium bg-red-100">
                        {item.kpiThucNhanTheoIi.toLocaleString('vi-VN')}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.caNhanTuDanhGia}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.capTren1}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 text-center">{item.capTren2}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* DANH SÁCH KIỂM TRA NỘI BỘ */}
          {activeTab === 'inspections' && (
            <div className="overflow-x-auto">
              <div className="text-center py-4 bg-gray-100 font-bold text-lg">DANH SÁCH KIỂM TRA NỘI BỘ</div>
              <table className="w-full border-collapse border border-gray-400">
                <thead>
                  <tr className="bg-green-200 border-b-2 border-gray-400">
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-12">STT</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-20">Mã vi phạm</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Ngày kiểm tra</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Mã kỳ hoạch kiểm tra</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-20">Mã nhân viên phạm lỗi</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-32">Tên nhân viên phạm lỗi</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Loại vi phạm</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 flex-1">Nội dung phạm lỗi</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-32">Mức độ</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-20">Phạm lỗi lần</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-32">Người kiểm tra</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-20">Mã người kiểm tra chứng</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-32">Người kiểm tra chứng</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 w-20">Hoạt động</th>
                  </tr>
                </thead>
                <tbody>
                  {inspectionData.map((item) => (
                    <tr key={item.id} className="border-b border-gray-400 bg-white hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.stt}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.maViPham}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.ngayKiemTra}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.maKyHoachKiemTra}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.maNhanVienPhamLoi}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400">{item.tenNhanVienPhamLoi}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.loaiViPham}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400">{item.noiDungPhamLoi}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400">{item.mucDo}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.phamLoiLan}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400">{item.nguoiKiemTra}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.maNguoiKiemTraChung}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400">{item.nguoiKiemTraChung}</td>
                      <td className="px-4 py-3 text-sm text-gray-900">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => openDetailModal(item)}
                            className="text-blue-600 hover:text-blue-800"
                            title="Xem chi tiết"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="text-green-600 hover:text-green-800" title="Chỉnh sửa">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-800" title="Xóa">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* BẢNG TÍNH LƯƠNG */}
          {activeTab === 'payroll' && (
            <div className="overflow-x-auto">
              <div className="text-center py-4 bg-blue-100 font-bold text-lg">BẢNG TÍNH LƯƠNG</div>
              <table className="w-full border-collapse border border-gray-400">
                <thead>
                  <tr className="bg-blue-300 border-b-2 border-gray-400">
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-12">STT</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-20">Mã NV</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-32">Tên nhân viên</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Chức vụ</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-20">Tháng/Năm</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Lương cơ bản</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Phụ cấp chức vụ</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Phụ cấp khác</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Thưởng KPI</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Thưởng dự án</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 bg-green-400 text-white w-24">Tổng thu nhập</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">BHXH</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">BHYT</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">BHTN</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Thuế TNCN</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 bg-red-500 text-white w-24">Tổng khấu trừ</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 bg-green-500 text-white w-24">Thực lĩnh</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-20">Số ngày làm</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-20">Số ngày nghỉ</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 w-20">Số giờ làm thêm</th>
                  </tr>
                </thead>
                <tbody>
                  {payrollData.map((item) => (
                    <tr key={item.id} className="border-b border-gray-400 bg-white hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.stt}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center font-medium text-blue-600">{item.maNhanVien}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400">{item.tenNhanVien}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.chucVu}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.thangNam}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-medium">
                        {item.luongCoBan.toLocaleString('vi-VN')}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-medium">
                        {item.phuCapChucVu.toLocaleString('vi-VN')}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-medium">
                        {item.phuCapKhac.toLocaleString('vi-VN')}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-medium">
                        {item.thuongKPI.toLocaleString('vi-VN')}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-medium">
                        {item.thuongDuAn.toLocaleString('vi-VN')}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-bold bg-green-100">
                        {item.tongThuNhap.toLocaleString('vi-VN')}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-medium">
                        {item.baoHiemXaHoi.toLocaleString('vi-VN')}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-medium">
                        {item.baoHiemYTe.toLocaleString('vi-VN')}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-medium">
                        {item.baoHiemThatNghiep.toLocaleString('vi-VN')}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-medium">
                        {item.thueThuNhapCaNhan.toLocaleString('vi-VN')}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-bold bg-red-100">
                        {item.tongKhauTru.toLocaleString('vi-VN')}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-bold bg-green-100">
                        {item.thucLinh.toLocaleString('vi-VN')}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.soNgayLam}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.soNgayNghi}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 text-center">{item.soGioLamThem}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* BẢNG LƯƠNG NHÂN VIÊN */}
          {activeTab === 'salaries' && (
            <div className="overflow-x-auto">
              <div className="text-center py-4 bg-gray-100 font-bold text-lg">NGHIỆP VỤ</div>
              <table className="w-full border-collapse border border-gray-400">
                <thead>
                  <tr className="bg-green-200 border-b-2 border-gray-400">
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-12">STT</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-32">Vị trí</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Lương cơ bản</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">KPI công thêm</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Học việc</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Trung cấp</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Nâng cao</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Lành nghề</th>
                    <th className="px-4 py-3 text-center text-sm font-bold text-gray-800 border-r border-gray-400 w-24">Chuyên nghiệp</th>
                  </tr>
                </thead>
                <tbody>
                  {salaryData.map((item) => (
                    <tr key={item.id} className="border-b border-gray-400 bg-white hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-center">{item.stt}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400">{item.viTri}</td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-medium">
                        {item.luongCoBan.toLocaleString('vi-VN')}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-medium">
                        {item.kpiCongThem > 0 ? item.kpiCongThem.toLocaleString('vi-VN') : '-'}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-medium">
                        {item.hocViec > 0 ? item.hocViec.toLocaleString('vi-VN') : '-'}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-medium">
                        {item.trungCap > 0 ? item.trungCap.toLocaleString('vi-VN') : '-'}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-medium">
                        {item.nangCao > 0 ? item.nangCao.toLocaleString('vi-VN') : '-'}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-medium">
                        {item.lanhNghe > 0 ? item.lanhNghe.toLocaleString('vi-VN') : '-'}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-400 text-right font-medium">
                        {item.chuyenNghiep > 0 ? item.chuyenNghiep.toLocaleString('vi-VN') : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Responsibility Modal */}
        {isResponsibilityModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="bg-gradient-to-r from-blue-400 to-blue-500 px-6 py-4 flex justify-between items-center sticky top-0">
                <h2 className="text-2xl font-bold text-white">TẠO TRÁCH NHIỆM</h2>
                <button
                  onClick={() => {
                    setIsResponsibilityModalOpen(false);
                    setResponsibilityItems([{ id: 1, nhiemVu: '', tyTrong: '' }]);
                    setNextItemId(2);
                  }}
                  className="text-white hover:text-gray-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form className="p-6 space-y-4">
                {/* Row 1 */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tên nhân viên thực hiện:</label>
                    <input
                      type="text"
                      value={responsibilityFormData.tenNhanVienThucHien}
                      onChange={(e) => setResponsibilityFormData({...responsibilityFormData, tenNhanVienThucHien: e.target.value})}
                      placeholder="Nhập tên nhân viên"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Hiển thị khi đăng nhập:</label>
                    <input
                      type="text"
                      value={responsibilityFormData.hienThiKhiDangNhap}
                      onChange={(e) => setResponsibilityFormData({...responsibilityFormData, hienThiKhiDangNhap: e.target.value})}
                      placeholder="Nhập thông tin"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Vị trí */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Vị trí:</label>
                  <input
                    type="text"
                    value={responsibilityFormData.viTri}
                    onChange={(e) => setResponsibilityFormData({...responsibilityFormData, viTri: e.target.value})}
                    placeholder="Nhập vị trí"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Section Header */}
                <div className="bg-gray-600 text-white px-4 py-2 rounded font-medium mt-6">
                  Trách nhiệm/chức năng
                </div>

                {/* Responsibility Items */}
                <div className="space-y-4 border border-gray-300 rounded-lg p-4 bg-gray-50">
                  {responsibilityItems.map((item, index) => (
                    <div key={item.id} className="space-y-3 pb-4 border-b border-gray-300 last:border-b-0 last:pb-0">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Trách nhiệm/chức năng #{index + 1}</span>
                        {responsibilityItems.length > 1 && (
                          <button
                            type="button"
                            onClick={() => setResponsibilityItems(responsibilityItems.filter(i => i.id !== item.id))}
                            className="text-red-600 hover:text-red-800 text-sm font-medium"
                          >
                            Xóa
                          </button>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Nhiệm vụ:</label>
                        <textarea
                          value={item.nhiemVu}
                          onChange={(e) => {
                            const updated = responsibilityItems.map(i =>
                              i.id === item.id ? {...i, nhiemVu: e.target.value} : i
                            );
                            setResponsibilityItems(updated);
                          }}
                          placeholder="Nhập nhiệm vụ"
                          rows={2}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Tỷ trọng (%):</label>
                        <input
                          type="number"
                          value={item.tyTrong}
                          onChange={(e) => {
                            const updated = responsibilityItems.map(i =>
                              i.id === item.id ? {...i, tyTrong: e.target.value} : i
                            );
                            setResponsibilityItems(updated);
                          }}
                          placeholder="Nhập tỷ trọng"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add more button */}
                <button
                  type="button"
                  onClick={() => {
                    setResponsibilityItems([...responsibilityItems, { id: nextItemId, nhiemVu: '', tyTrong: '' }]);
                    setNextItemId(nextItemId + 1);
                  }}
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" />
                  Thêm trách nhiệm/chức năng
                </button>

                {/* Action Buttons */}
                <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => {
                      setIsResponsibilityModalOpen(false);
                      setResponsibilityItems([{ id: 1, nhiemVu: '', tyTrong: '' }]);
                      setNextItemId(2);
                    }}
                    className="px-8 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 font-medium"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-2 bg-green-500 text-white rounded hover:bg-green-600 font-medium"
                  >
                    Tạo trách nhiệm
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

          {/* QUẢN LÝ USER */}
          {activeTab === 'users' && (
            <div className="p-6">
              <UserManagement />
            </div>
          )}

        {/* Detail Modal */}
        {isDetailModalOpen && selectedItem && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Chi tiết thông tin</h2>
                  <button
                    onClick={closeDetailModal}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Object.entries(selectedItem).map(([key, value]) => (
                    <div key={key} className="bg-gray-50 p-4 rounded-lg">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {key.charAt(0).toUpperCase() + key.slice(1)}
                      </label>
                      <p className="text-sm text-gray-900">{String(value)}</p>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end gap-4 mt-6">
                  <button
                    onClick={closeDetailModal}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Đóng
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                    Chỉnh sửa
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QualityPersonnel;
