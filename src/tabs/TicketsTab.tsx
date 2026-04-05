import { useState } from 'react';
import { QrCode, Info, XCircle, Calendar, MapPin } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import TicketDetail from '../components/TicketDetail';

const mockTickets = [
  {
    id: 'tk_1',
    type: 'monthly',
    parkingName: 'Bãi xe Vincom Center',
    licensePlate: '59A1-123.45',
    vehicleName: 'Honda Vision',
    time: '15 ngày',
    subTime: 'Hết hạn 20/05/2026',
    location: 'Tầng hầm B2, Khu C',
    price: '150.000đ/tháng',
    paymentMethod: 'MoMo',
    code: 'V-84729104'
  },
  {
    id: 'tk_2',
    type: 'prebooked',
    parkingName: 'Bãi xe Phố đi bộ',
    licensePlate: '59A1-123.45',
    vehicleName: 'Honda Vision',
    time: 'Hôm nay, 19:00 - 22:00',
    subTime: null,
    location: 'Khu vực A (Gần lối ra)',
    price: '45.000đ',
    paymentMethod: 'ZaloPay',
    code: 'P-99283711'
  }
];

export default function TicketsTab({ openQR }: { openQR: () => void }) {
  const [selectedTicket, setSelectedTicket] = useState<any>(null);

  return (
    <div className="w-full h-full bg-gray-50 p-5 pt-8 overflow-y-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Vé của tôi</h1>

      <div className="flex flex-col gap-5">
        {mockTickets.map((ticket) => {
          const isMonthly = ticket.type === 'monthly';
          
          return (
            <div key={ticket.id} className={`bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden ${!isMonthly ? 'opacity-90' : ''}`}>
              <div className={`${isMonthly ? 'bg-blue-600' : 'bg-gray-900'} p-5 text-white flex justify-between items-start`}>
                <div>
                  <span className="bg-white/20 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
                    {isMonthly ? 'Vé Tháng' : 'Đặt trước'}
                  </span>
                  <h3 className="font-bold text-xl mt-3 leading-tight whitespace-pre-line">
                    {ticket.parkingName.replace(' ', '\n')}
                  </h3>
                </div>
                <div className="text-right">
                  <p className={`text-xs mb-1 font-medium ${isMonthly ? 'text-blue-200' : 'text-gray-400'}`}>Biển số</p>
                  <p className="font-bold font-mono bg-white/10 px-2 py-1 rounded-lg">{ticket.licensePlate}</p>
                </div>
              </div>
              
              <div className="p-5">
                <div className="flex items-start gap-3 mb-4">
                  <Calendar size={20} className="text-gray-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500 font-medium mb-0.5">
                      {isMonthly ? 'Thời hạn còn lại' : 'Thời gian đặt'}
                    </p>
                    <p className="font-bold text-gray-900">
                      {ticket.time} {ticket.subTime && <span className="font-medium text-gray-500 text-sm">({ticket.subTime})</span>}
                    </p>
                  </div>
                </div>
                {ticket.location && (
                  <div className="flex items-start gap-3 mb-6">
                    <MapPin size={20} className="text-gray-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500 font-medium mb-0.5">Vị trí</p>
                      <p className="font-bold text-gray-900">{ticket.location}</p>
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <button 
                    onClick={openQR}
                    className={`flex-1 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 text-sm transition-colors ${
                      isMonthly 
                        ? 'bg-blue-50 text-blue-700 active:bg-blue-100' 
                        : 'bg-black text-white active:bg-gray-800'
                    }`}
                  >
                    <QrCode size={18} /> Mã QR
                  </button>
                  <button 
                    onClick={() => setSelectedTicket(ticket)}
                    className="flex-1 bg-gray-100 text-gray-900 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 text-sm active:bg-gray-200 transition-colors"
                  >
                    <Info size={18} /> Chi tiết
                  </button>
                  <button className="flex-none bg-red-50 text-red-600 px-4 py-3 rounded-2xl font-bold flex items-center justify-center active:bg-red-100 transition-colors">
                    <XCircle size={20} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full Screen Ticket Detail Modal */}
      <AnimatePresence>
        {selectedTicket && (
          <TicketDetail 
            ticket={selectedTicket} 
            onClose={() => setSelectedTicket(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
