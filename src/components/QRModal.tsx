import { useState } from 'react';
import { X, QrCode, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function QRModal({ onClose }: { onClose: () => void }) {
  const [selectedVehicle, setSelectedVehicle] = useState('Honda Vision - 59A1-123.45');

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div 
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="bg-white rounded-3xl w-full max-w-sm p-6 relative z-10 shadow-2xl flex flex-col items-center"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full text-gray-500 hover:bg-gray-200 transition-colors"
          >
            <X size={20} />
          </button>

          <h3 className="text-lg font-bold mb-6 text-gray-900">Mã QR Gửi Xe</h3>

          {/* Vehicle Selector */}
          <div className="w-full mb-8 relative">
            <label className="block text-xs text-gray-500 mb-1.5 font-medium uppercase tracking-wider">Chọn xe gửi</label>
            <button className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3.5 flex justify-between items-center active:bg-gray-100 transition-colors text-left">
              <span className="font-semibold text-gray-900">{selectedVehicle}</span>
              <ChevronDown size={20} className="text-gray-400" />
            </button>
          </div>

          {/* QR Code Placeholder */}
          <div className="bg-white p-4 rounded-2xl border-2 border-gray-100 shadow-sm mb-6">
            <QrCode size={200} className="text-gray-900" strokeWidth={1.5} />
          </div>

          <p className="text-sm text-gray-500 text-center font-medium">
            Đưa mã này vào máy quét tại cổng bãi xe để vào/ra.
          </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
