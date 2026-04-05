import { ArrowLeft, MapPin, Clock, Car, CreditCard, QrCode, Receipt, HelpCircle, Navigation } from 'lucide-react';
import { motion } from 'motion/react';

interface SessionDetailProps {
  session: any;
  onClose: () => void;
}

export default function SessionDetail({ session, onClose }: SessionDetailProps) {
  if (!session) return null;

  const isActive = session.status === 'active';

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 bg-gray-50 z-[60] flex flex-col"
    >
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center justify-between border-b border-gray-100 shrink-0 pt-8">
        <button 
          onClick={onClose}
          className="p-2 -ml-2 text-gray-900 active:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-lg font-bold text-gray-900">Chi tiết phiên gửi</h2>
        <div className="w-10"></div> {/* Spacer for centering */}
      </div>

      <div className="flex-1 overflow-y-auto p-5 pb-32">
        {/* Status Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-4 flex flex-col items-center text-center">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${isActive ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'}`}>
            {isActive ? <Clock size={32} /> : <CheckCircle2 size={32} />}
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">{session.parkingName}</h3>
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${isActive ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
            {isActive ? 'Đang diễn ra' : 'Đã hoàn thành'}
          </span>
        </div>

        {/* Info Sections */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-4">
          {/* Location */}
          <div className="p-5 border-b border-gray-50 flex gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-gray-500">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Địa điểm</p>
              <p className="font-bold text-gray-900">{session.parkingName}</p>
              <p className="text-sm text-gray-500 font-medium mt-0.5">{session.address}</p>
            </div>
          </div>

          {/* Time */}
          <div className="p-5 border-b border-gray-50 flex gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-gray-500">
              <Clock size={20} />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-3">Thời gian</p>
              <div className="flex justify-between items-center mb-3">
                <div>
                  <p className="text-xs text-gray-400 font-medium mb-0.5">Vào lúc</p>
                  <p className="font-bold text-gray-900">{session.timeIn}</p>
                </div>
                <div className="h-px bg-gray-200 flex-1 mx-4"></div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 font-medium mb-0.5">Ra lúc</p>
                  <p className="font-bold text-gray-900">{session.timeOut || '--:--'}</p>
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 flex justify-between items-center">
                <span className="text-sm font-medium text-gray-500">Tổng thời gian</span>
                <span className="font-bold text-gray-900">{session.duration}</span>
              </div>
            </div>
          </div>

          {/* Vehicle */}
          <div className="p-5 flex gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-gray-500">
              <Car size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Phương tiện</p>
              <p className="font-bold text-gray-900">{session.vehicleName}</p>
              <p className="text-sm font-mono bg-gray-100 px-2 py-1 rounded-md inline-block mt-1">{session.licensePlate}</p>
            </div>
          </div>
        </div>

        {/* Payment/Cost */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-5 mb-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-gray-500">
              <Receipt size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">
                {isActive ? 'Tạm tính' : 'Tổng tiền'}
              </p>
              <p className="text-2xl font-black text-gray-900">{session.cost}</p>
            </div>
          </div>
          {!isActive && session.paymentMethod && (
            <div className="bg-gray-50 rounded-xl p-3 flex justify-between items-center mt-2">
              <span className="text-sm font-medium text-gray-500">Thanh toán qua</span>
              <div className="flex items-center gap-2">
                <CreditCard size={16} className="text-gray-400" />
                <span className="font-bold text-gray-900">{session.paymentMethod}</span>
              </div>
            </div>
          )}
        </div>

        {/* QR Code for Active Session */}
        {isActive && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center text-center">
            <p className="text-sm font-bold text-gray-900 mb-4">Mã QR xuất bến</p>
            <div className="bg-white p-3 rounded-2xl border-2 border-gray-100 shadow-sm mb-3">
              <QrCode size={120} className="text-gray-900" strokeWidth={1.5} />
            </div>
            <p className="text-xs text-gray-500 font-medium">Đưa mã này cho nhân viên hoặc máy quét khi ra khỏi bãi.</p>
          </div>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-white border-t border-gray-100 flex gap-3 pb-8 shadow-[0_-10px_20px_rgba(0,0,0,0.03)]">
        {isActive ? (
          <>
            <button className="flex-1 bg-gray-100 text-gray-900 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:bg-gray-200 transition-colors">
              <Navigation size={20} /> Chỉ đường
            </button>
            <button className="flex-1 bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:bg-gray-800 transition-colors">
              <CreditCard size={20} /> Thanh toán
            </button>
          </>
        ) : (
          <>
            <button className="flex-1 bg-gray-100 text-gray-900 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:bg-gray-200 transition-colors">
              <HelpCircle size={20} /> Hỗ trợ
            </button>
            <button className="flex-1 bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:bg-gray-800 transition-colors">
              <Receipt size={20} /> Xuất hóa đơn
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
}

// Helper icon for CheckCircle2 since it wasn't imported at the top
function CheckCircle2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
