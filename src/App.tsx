/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Map, Clock, Ticket, User, QrCode } from 'lucide-react';
import MapTab from './tabs/MapTab';
import SessionsTab from './tabs/SessionsTab';
import TicketsTab from './tabs/TicketsTab';
import ProfileTab from './tabs/ProfileTab';
import QRModal from './components/QRModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('map');
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen w-full bg-gray-50 overflow-hidden relative font-sans text-gray-900">
      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto pb-24 relative">
        {activeTab === 'map' && <MapTab />}
        {activeTab === 'sessions' && <SessionsTab />}
        {activeTab === 'tickets' && <TicketsTab openQR={() => setIsQRModalOpen(true)} />}
        {activeTab === 'profile' && <ProfileTab />}
      </div>

      {/* Bottom Navigation Shell */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-2 flex justify-between items-center z-40 pb-6 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <button 
          onClick={() => setActiveTab('map')}
          className={`flex flex-col items-center p-2 transition-colors ${activeTab === 'map' ? 'text-black' : 'text-gray-400'}`}
        >
          <Map size={24} strokeWidth={activeTab === 'map' ? 2.5 : 2} />
          <span className="text-[10px] mt-1 font-bold">Bản đồ</span>
        </button>
        
        <button 
          onClick={() => setActiveTab('sessions')}
          className={`flex flex-col items-center p-2 transition-colors ${activeTab === 'sessions' ? 'text-black' : 'text-gray-400'}`}
        >
          <Clock size={24} strokeWidth={activeTab === 'sessions' ? 2.5 : 2} />
          <span className="text-[10px] mt-1 font-bold">Phiên gửi</span>
        </button>

        {/* Central QR Button */}
        <div className="relative -top-6 flex justify-center w-16">
          <button 
            onClick={() => setIsQRModalOpen(true)}
            className="absolute bg-green-500 text-white p-4 rounded-full shadow-xl shadow-green-500/30 flex items-center justify-center active:scale-95 transition-transform"
          >
            <QrCode size={28} strokeWidth={2.5} />
          </button>
        </div>

        <button 
          onClick={() => setActiveTab('tickets')}
          className={`flex flex-col items-center p-2 transition-colors ${activeTab === 'tickets' ? 'text-black' : 'text-gray-400'}`}
        >
          <Ticket size={24} strokeWidth={activeTab === 'tickets' ? 2.5 : 2} />
          <span className="text-[10px] mt-1 font-bold">Vé</span>
        </button>

        <button 
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center p-2 transition-colors ${activeTab === 'profile' ? 'text-black' : 'text-gray-400'}`}
        >
          <User size={24} strokeWidth={activeTab === 'profile' ? 2.5 : 2} />
          <span className="text-[10px] mt-1 font-bold">Hồ sơ</span>
        </button>
      </div>

      {/* QR Modal */}
      {isQRModalOpen && <QRModal onClose={() => setIsQRModalOpen(false)} />}
    </div>
  );
}
