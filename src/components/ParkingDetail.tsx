import { ArrowLeft, MapPin, Clock, Shield, Camera, Car, Star, Navigation, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

interface ParkingDetailProps {
  parking: any;
  onClose: () => void;
}

export default function ParkingDetail({ parking, onClose }: ParkingDetailProps) {
  if (!parking) return null;

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 bg-white z-[60] flex flex-col"
    >
      {/* Header Image & Actions */}
      <div className="relative h-72 bg-gray-200 shrink-0">
        <img 
          src={`https://picsum.photos/seed/${parking.id + 10}/800/600`} 
          alt={parking.name} 
          className="w-full h-full object-cover" 
          referrerPolicy="no-referrer" 
        />
        <div className="absolute top-0 left-0 right-0 p-4 pt-10 bg-gradient-to-b from-black/60 to-transparent flex justify-between items-center">
          <button 
            onClick={onClose} 
            className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white active:scale-95 transition-transform"
          >
            <ArrowLeft size={20} />
          </button>
          <button className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white active:scale-95 transition-transform">
            <Star size={20} />
          </button>
        </div>
        
        {/* Status Badge */}
        <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${
            parking.status === 'green' ? 'bg-green-500' : 
            parking.status === 'yellow' ? 'bg-yellow-500' : 'bg-red-500'
          }`}></div>
          <span className="text-sm font-bold text-gray-900">
            {parking.available} <span className="text-gray-500 font-medium">/ {parking.total} chỗ trống</span>
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="flex-1 overflow-y-auto p-5 pb-32">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{parking.name}</h1>
        <div className="flex items-start gap-2 text-gray-500 mb-6">
          <MapPin size={18} className="shrink-0 mt-0.5 text-gray-400" />
          <span className="text-sm font-medium leading-relaxed">{parking.address}</span>
        </div>

        {/* Info Cards */}
        <div className="flex gap-3 mb-8">
          <div className="flex-1 bg-blue-50 rounded-2xl p-4 border border-blue-100">
            <p className="text-xs text-blue-600 font-bold uppercase tracking-wider mb-1">Giá giờ</p>
            <p className="text-lg font-black text-blue-900">{parking.price}</p>
          </div>
          <div className="flex-1 bg-gray-50 rounded-2xl p-4 border border-gray-100">
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Khoảng cách</p>
            <p className="text-lg font-black text-gray-900">{parking.distance}</p>
          </div>
        </div>

        {/* Features */}
        <h3 className="font-bold text-lg text-gray-900 mb-4">Tiện ích</h3>
        <div className="grid grid-cols-2 gap-y-4 gap-x-2 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center shrink-0">
              <Shield size={18} className="text-green-600" />
            </div>
            <span className="text-sm font-bold text-gray-700">Bảo vệ 24/7</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
              <Camera size={18} className="text-blue-600" />
            </div>
            <span className="text-sm font-bold text-gray-700">Camera an ninh</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center shrink-0">
              <Clock size={18} className="text-purple-600" />
            </div>
            <span className="text-sm font-bold text-gray-700">Mở cửa 24/7</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center shrink-0">
              <Car size={18} className="text-orange-600" />
            </div>
            <span className="text-sm font-bold text-gray-700">Có mái che</span>
          </div>
        </div>

        {/* Description */}
        <h3 className="font-bold text-lg text-gray-900 mb-3">Giới thiệu</h3>
        <p className="text-gray-600 text-sm leading-relaxed font-medium">
          Bãi đỗ xe rộng rãi, an ninh đảm bảo với hệ thống camera giám sát 24/7. Phù hợp cho cả xe máy và ô tô. Có nhân viên hỗ trợ dắt xe và hướng dẫn đỗ xe an toàn. Hệ thống thanh toán tự động tiện lợi.
        </p>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-white border-t border-gray-100 flex gap-3 pb-8 shadow-[0_-10px_20px_rgba(0,0,0,0.03)]">
        <button className="flex-1 bg-gray-100 text-gray-900 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:bg-gray-200 transition-colors">
          <Navigation size={20} /> Chỉ đường
        </button>
        <button className="flex-1 bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:bg-gray-800 transition-colors">
          <Calendar size={20} /> Đặt chỗ
        </button>
      </div>
    </motion.div>
  );
}
