import { User, Car, Settings, LogOut, ChevronRight, CreditCard, Bell } from 'lucide-react';

export default function ProfileTab() {
  const menuItems = [
    { icon: <User size={20} />, label: 'Thông tin cá nhân', color: 'text-blue-600', bg: 'bg-blue-50' },
    { icon: <Car size={20} />, label: 'Hồ sơ xe', color: 'text-green-600', bg: 'bg-green-50' },
    { icon: <CreditCard size={20} />, label: 'Phương thức thanh toán', color: 'text-purple-600', bg: 'bg-purple-50' },
    { icon: <Bell size={20} />, label: 'Cài đặt thông báo', color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { icon: <Settings size={20} />, label: 'Tùy chỉnh giao diện', color: 'text-gray-600', bg: 'bg-gray-100' },
  ];

  return (
    <div className="w-full h-full bg-gray-50 p-5 pt-8 overflow-y-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Hồ sơ</h1>

      {/* User Info Card */}
      <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-6 flex items-center gap-4">
        <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden shrink-0 border-2 border-white shadow-sm">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold text-gray-900">Nguyễn Văn A</h2>
          <p className="text-sm text-gray-500 font-medium mt-0.5">090 123 4567</p>
        </div>
        <button className="text-blue-700 font-bold text-sm bg-blue-50 px-4 py-2 rounded-xl active:bg-blue-100 transition-colors">
          Sửa
        </button>
      </div>

      {/* Menu List */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        {menuItems.map((item, index) => (
          <button 
            key={index}
            className={`w-full flex items-center gap-4 p-4 active:bg-gray-50 transition-colors ${
              index !== menuItems.length - 1 ? 'border-b border-gray-50' : ''
            }`}
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${item.bg} ${item.color}`}>
              {item.icon}
            </div>
            <span className="flex-1 text-left font-bold text-gray-900">{item.label}</span>
            <ChevronRight size={20} className="text-gray-300 shrink-0" />
          </button>
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3">
        <button className="w-full bg-white border border-gray-200 text-gray-900 py-4 rounded-2xl font-bold active:bg-gray-50 transition-colors">
          Đổi tài khoản
        </button>
        <button className="w-full bg-red-50 text-red-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:bg-red-100 transition-colors">
          <LogOut size={20} /> Đăng xuất
        </button>
      </div>
    </div>
  );
}
