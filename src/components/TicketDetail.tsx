import { ArrowLeft, MapPin, Calendar, Car, CreditCard, QrCode, Navigation, RefreshCw, XCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface TicketDetailProps {
  ticket: any;
  onClose: () => void;
}

export default function TicketDetail({ ticket, onClose }: TicketDetailProps) {
  if (!ticket) return null;

  const isMonthly = ticket.type === 'monthly';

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
        <h2 className="text-lg font-bold text-gray-900">Chi tiết vé</h2>
        <div className="w-10"></div> {/* Spacer */}
      </div>

      <div className="flex-1 overflow-y-auto p-5 pb-32">
        {/* QR Code Section */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center text-center mb-4">
          <div className="bg-gray-50 p-4 rounded-2xl border-2 border-gray-100 shadow-inner mb-4">
            <QrCode size={160} className="text-gray-900" strokeWidth={1.5} />
          </div>
          <p className="text-sm font-bold text-gray-900 mb-1">{ticket.code || 'V-84729104'}</p>
          <p className="text-xs text-gray-500 font-medium">Đưa mã này vào máy quét tại cổng bãi xe</p>
        </div>

        {/* Ticket Main Info */}
        <div className={`rounded-3xl shadow-sm overflow-hidden mb-4 text-white ${isMonthly ? 'bg-blue-600' : 'bg-gray-900'}`}>
          <div className="p-5 flex justify-between items-start">
            <div>
              <span className="bg-white/20 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
                {isMonthly ? 'Vé Tháng' : 'Đặt trước'}
              </span>
              <h3 className="font-bold text-2xl mt-3 leading-tight">{ticket.parkingName}</h3>
            </div>
            <div className="text-right">
              <p className={`text-xs mb-1 font-medium ${isMonthly ? 'text-blue-200' : 'text-gray-400'}`}>Biển số</p>
              <p className="font-bold font-mono bg-white/10 px-2 py-1 rounded-lg">{ticket.licensePlate}</p>
            </div>
          </div>
          <div className="px-5 pb-5">
            <div className={`h-px w-full mb-4 ${isMonthly ? 'bg-blue-500' : 'bg-gray-700'}`}></div>
            <p className={`text-xs font-medium mb-1 ${isMonthly ? 'text-blue-200' : 'text-gray-400'}`}>
              {isMonthly ? 'Trạng thái' : 'Mã đặt chỗ'}
            </p>
            <p className="font-bold text-lg">
              {isMonthly ? 'Đang hoạt động' : 'Đã xác nhận'}
            </p>
          </div>
        </div>

        {/* Detailed Info */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-4">
          {/* Time */}
          <div className="p-5 border-b border-gray-50 flex gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-gray-500">
              <Calendar size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">
                {isMonthly ? 'Thời hạn' : 'Thời gian đặt'}
              </p>
              <p className="font-bold text-gray-900">{ticket.time}</p>
              {ticket.subTime && <p className="text-sm text-gray-500 font-medium mt-0.5">{ticket.subTime}</p>}
            </div>
          </div>

          {/* Location */}
          <div className="p-5 border-b border-gray-50 flex gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-gray-500">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Vị trí</p>
              <p className="font-bold text-gray-900">{ticket.location || 'Chưa chỉ định'}</p>
            </div>
          </div>

          {/* Vehicle */}
          <div className="p-5 border-b border-gray-50 flex gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-gray-500">
              <Car size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Phương tiện</p>
              <p className="font-bold text-gray-900">{ticket.vehicleName}</p>
            </div>
          </div>

          {/* Payment */}
          <div className="p-5 flex gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-gray-500">
              <CreditCard size={20} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Thanh toán</p>
              <p className="font-bold text-gray-900">{ticket.price}</p>
              <p className="text-sm text-gray-500 font-medium mt-0.5">Đã thanh toán qua {ticket.paymentMethod}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-white border-t border-gray-100 flex gap-3 pb-8 shadow-[0_-10px_20px_rgba(0,0,0,0.03)]">
        <button className="flex-1 bg-gray-100 text-gray-900 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:bg-gray-200 transition-colors">
          <Navigation size={20} /> Chỉ đường
        </button>
        {isMonthly ? (
          <button className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:bg-blue-700 transition-colors">
            <RefreshCw size={20} /> Gia hạn
          </button>
        ) : (
          <button className="flex-1 bg-red-50 text-red-600 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:bg-red-100 transition-colors">
            <XCircle size={20} /> Hủy vé
          </button>
        )}
      </div>
    </motion.div>
  );
}
