import { useState } from 'react';
import { Search, MapPin, Navigation, Star, Clock, X, Info, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Map, Overlay } from 'pigeon-maps';
import ParkingDetail from '../components/ParkingDetail';

const mockMarkers = [
  { id: 1, lat: 10.7780, lng: 106.7025, status: 'green', name: 'Bãi xe Vincom', address: '72 Lê Thánh Tôn, Q1', available: 45, total: 100, price: '10.000đ/h', distance: '0.5 km' },
  { id: 2, lat: 10.7715, lng: 106.7046, status: 'yellow', name: 'Bãi xe Bitexco', address: '2 Hải Triều, Q1', available: 5, total: 50, price: '15.000đ/h', distance: '1.2 km' },
  { id: 3, lat: 10.7743, lng: 106.7031, status: 'red', name: 'Bãi xe Phố đi bộ', address: 'Nguyễn Huệ, Q1', available: 0, total: 200, price: '20.000đ/h', distance: '0.8 km' },
  { id: 4, lat: 10.7725, lng: 106.6980, status: 'overloaded', name: 'Bãi xe Chợ Bến Thành', address: 'Lê Lợi, Q1', available: 0, total: 150, price: '10.000đ/h', distance: '1.5 km' },
];

export default function MapTab() {
  const [selectedParking, setSelectedParking] = useState<any>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [center, setCenter] = useState<[number, number]>([10.7743, 106.7031]);
  const [zoom, setZoom] = useState(15);

  return (
    <div className="w-full h-full relative bg-[#e5e3df]">
      {/* Real Map Background */}
      <div className="absolute inset-0 z-0">
        <Map 
          center={center} 
          zoom={zoom} 
          onBoundsChanged={({ center, zoom }) => { 
            setCenter(center) 
            setZoom(zoom) 
          }}
        >
          {mockMarkers.map((marker) => (
            <Overlay key={marker.id} anchor={[marker.lat, marker.lng]} offset={[50, 65]}>
              <button
                onClick={() => {
                  setSelectedParking(marker);
                  setCenter([marker.lat, marker.lng]);
                }}
                className="relative flex flex-col items-center justify-center drop-shadow-md active:scale-90 transition-transform group w-[100px]"
              >
                {/* Marker Name Bubble */}
                <div className="bg-white px-2.5 py-1 rounded-lg shadow-sm text-[11px] font-bold text-gray-800 mb-1 border border-gray-100 whitespace-nowrap z-10">
                  {marker.name}
                </div>
                {/* Marker Pin */}
                <div className="relative">
                  {marker.status === 'green' && <MapPin size={42} className="text-green-500 fill-green-100" strokeWidth={1.5} />}
                  {marker.status === 'yellow' && <MapPin size={42} className="text-yellow-500 fill-yellow-100" strokeWidth={1.5} />}
                  {marker.status === 'red' && <MapPin size={42} className="text-red-500 fill-red-100" strokeWidth={1.5} />}
                  {marker.status === 'overloaded' && (
                    <div className="relative">
                      <MapPin size={42} className="text-red-600 fill-red-200" strokeWidth={1.5} />
                      <AlertTriangle size={16} className="absolute top-2 left-1/2 -translate-x-1/2 text-red-600" strokeWidth={3} />
                    </div>
                  )}
                </div>
              </button>
            </Overlay>
          ))}
        </Map>
      </div>

      {/* Search Bar & Quick Filters */}
      <div className="absolute top-0 left-0 right-0 p-4 z-10 flex flex-col gap-3 pt-6 pointer-events-none">
        <div className="bg-white rounded-full shadow-lg shadow-black/5 flex items-center px-4 py-3.5 pointer-events-auto">
          <Search size={20} className="text-gray-400 mr-3 shrink-0" />
          <input 
            type="text" 
            placeholder="Tìm bãi đỗ xe..." 
            className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-400 font-medium text-base"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="p-1 shrink-0">
              <X size={18} className="text-gray-400" />
            </button>
          )}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 pointer-events-auto">
          <button className="whitespace-nowrap bg-white px-4 py-2.5 rounded-full shadow-md shadow-black/5 text-sm font-semibold text-gray-700 flex items-center gap-2 active:scale-95 transition-transform">
            <Navigation size={16} className="text-blue-500" /> Gần đây
          </button>
          <button className="whitespace-nowrap bg-white px-4 py-2.5 rounded-full shadow-md shadow-black/5 text-sm font-semibold text-gray-700 flex items-center gap-2 active:scale-95 transition-transform">
            <Star size={16} className="text-yellow-500" /> Đánh giá cao
          </button>
          <button className="whitespace-nowrap bg-white px-4 py-2.5 rounded-full shadow-md shadow-black/5 text-sm font-semibold text-gray-700 flex items-center gap-2 active:scale-95 transition-transform">
            <Clock size={16} className="text-green-500" /> Đang trống
          </button>
        </div>
      </div>

      {/* Bottom Sheet Modal for Parking Summary */}
      <AnimatePresence>
        {selectedParking && !showDetail && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/20 z-20 pointer-events-auto"
              onClick={() => setSelectedParking(null)}
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-30 p-6 pb-8 pointer-events-auto"
            >
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6"></div>
              
              <div className="flex justify-between items-start mb-5">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-1">{selectedParking.name}</h2>
                  <p className="text-gray-500 text-sm font-medium">{selectedParking.address}</p>
                </div>
                <div className="bg-gray-100 text-gray-900 px-3 py-1.5 rounded-lg font-bold text-sm">
                  {selectedParking.price}
                </div>
              </div>

              <div className="flex gap-3 mb-6">
                <div className="flex-1 bg-gray-50 rounded-2xl p-4 flex flex-col items-center justify-center border border-gray-100">
                  <span className="text-xs text-gray-500 mb-1 font-medium uppercase tracking-wider">Chỗ trống</span>
                  <span className={`text-xl font-black ${
                    selectedParking.status === 'green' ? 'text-green-600' : 
                    selectedParking.status === 'yellow' ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {selectedParking.available} <span className="text-sm text-gray-400 font-semibold">/ {selectedParking.total}</span>
                  </span>
                </div>
                <div className="flex-1 bg-gray-50 rounded-2xl p-4 flex flex-col items-center justify-center border border-gray-100">
                  <span className="text-xs text-gray-500 mb-1 font-medium uppercase tracking-wider">Khoảng cách</span>
                  <span className="text-xl font-black text-gray-900">{selectedParking.distance}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setShowDetail(true)}
                  className="flex-1 bg-gray-100 text-gray-900 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:bg-gray-200 transition-colors"
                >
                  <Info size={20} /> Chi tiết
                </button>
                <button className="flex-1 bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 active:bg-gray-800 transition-colors">
                  <Navigation size={20} /> Chỉ đường
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Full Screen Parking Detail Modal */}
      <AnimatePresence>
        {showDetail && selectedParking && (
          <ParkingDetail 
            parking={selectedParking} 
            onClose={() => setShowDetail(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
