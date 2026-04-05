import { useState } from 'react';
import { Clock, CheckCircle2, ChevronRight } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import SessionDetail from '../components/SessionDetail';

const currentSessionMock = {
  id: 'ss_1',
  status: 'active',
  parkingName: 'Bãi xe Vincom',
  address: '72 Lê Thánh Tôn, Quận 1, TP.HCM',
  vehicleName: 'Honda Vision',
  licensePlate: '59A1-123.45',
  timeIn: '08:30 - Hôm nay',
  timeOut: null,
  duration: '2h 15m',
  cost: '25.000đ',
};

const historySessionsMock = [
  {
    id: 'ss_2',
    status: 'completed',
    parkingName: 'Bãi xe Bitexco',
    address: '2 Hải Triều, Quận 1, TP.HCM',
    vehicleName: 'Honda Vision',
    licensePlate: '59A1-123.45',
    timeIn: '14:00 - Hôm qua',
    timeOut: '16:30 - Hôm qua',
    duration: '2h 30m',
    cost: '30.000đ',
    paymentMethod: 'MoMo',
  },
  {
    id: 'ss_3',
    status: 'completed',
    parkingName: 'Bãi xe Phố đi bộ',
    address: 'Nguyễn Huệ, Quận 1, TP.HCM',
    vehicleName: 'Honda Vision',
    licensePlate: '59A1-123.45',
    timeIn: '19:00 - 02/04/2026',
    timeOut: '22:00 - 02/04/2026',
    duration: '3h 00m',
    cost: '45.000đ',
    paymentMethod: 'ZaloPay',
  },
  {
    id: 'ss_4',
    status: 'completed',
    parkingName: 'Bãi xe Chợ Bến Thành',
    address: 'Lê Lợi, Quận 1, TP.HCM',
    vehicleName: 'Honda Vision',
    licensePlate: '59A1-123.45',
    timeIn: '09:00 - 01/04/2026',
    timeOut: '10:30 - 01/04/2026',
    duration: '1h 30m',
    cost: '15.000đ',
    paymentMethod: 'Tiền mặt',
  }
];

export default function SessionsTab() {
  const [selectedSession, setSelectedSession] = useState<any>(null);

  return (
    <div className="w-full h-full bg-gray-50 p-5 pt-8 overflow-y-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Phiên gửi xe</h1>

      {/* Current Session */}
      <div className="mb-8">
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Đang gửi</h2>
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                <Clock size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">{currentSessionMock.parkingName}</h3>
                <p className="text-sm text-gray-500 font-medium mt-0.5">{currentSessionMock.vehicleName} - {currentSessionMock.licensePlate}</p>
              </div>
            </div>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1 rounded-md shrink-0">
              Đang diễn ra
            </span>
          </div>
          
          <div className="bg-gray-50 rounded-2xl p-4 flex justify-between items-center mb-5 border border-gray-100">
            <div>
              <p className="text-xs text-gray-500 mb-1 font-medium">Thời gian gửi</p>
              <p className="font-bold text-gray-900">{currentSessionMock.timeIn}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500 mb-1 font-medium">Thời lượng</p>
              <p className="font-bold text-blue-600">{currentSessionMock.duration}</p>
            </div>
          </div>

          <button 
            onClick={() => setSelectedSession(currentSessionMock)}
            className="w-full py-3.5 bg-black text-white rounded-2xl font-bold active:bg-gray-800 transition-colors"
          >
            Xem chi tiết
          </button>
        </div>
      </div>

      {/* History */}
      <div>
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Lịch sử</h2>
        <div className="flex flex-col gap-3">
          {historySessionsMock.map((session) => (
            <button 
              key={session.id} 
              onClick={() => setSelectedSession(session)}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4 active:bg-gray-50 transition-colors text-left"
            >
              <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 shrink-0">
                <CheckCircle2 size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-gray-900 truncate">{session.parkingName}</h4>
                <div className="flex items-center text-xs text-gray-500 mt-1 font-medium">
                  <span className="truncate">{session.timeIn.split(' - ')[0]} - {session.timeOut?.split(' - ')[0]}</span>
                  <span className="mx-2 text-gray-300">•</span>
                  <span className="font-bold text-gray-700">{session.cost}</span>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-300 shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* Full Screen Session Detail Modal */}
      <AnimatePresence>
        {selectedSession && (
          <SessionDetail 
            session={selectedSession} 
            onClose={() => setSelectedSession(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
