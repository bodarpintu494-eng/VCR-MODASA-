import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Fuel, Users, Settings2, X, MessageCircle } from 'lucide-react';
import { CarData, SiteSettings } from '../types';
import { cn } from '../utils';

interface FleetProps {
  cars: CarData[];
  settings: SiteSettings;
}

export const Fleet = ({ cars, settings }: FleetProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCar, setSelectedCar] = useState<CarData | null>(null);
  const [activeImage, setActiveImage] = useState(0);

  const filteredCars = cars.filter(car => 
    car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    car.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleWhatsApp = (car: CarData) => {
    const message = `Hello ${settings.businessName}, I am interested in renting the ${car.brand} ${car.name}. Please provide more details.`;
    window.open(`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="pt-32 pb-24 px-6 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-white/20 font-mono text-xs uppercase tracking-[0.5em] mb-4"
            >
              Inventory / 2024
            </motion.div>
            <h1 className="text-8xl font-serif font-bold mb-6 tracking-tighter uppercase">The <span className="italic text-white/40">Fleet</span></h1>
            <p className="text-white/40 text-xl leading-relaxed">A meticulously maintained collection of premium vehicles, engineered for those who demand excellence.</p>
          </div>
          <div className="relative w-full md:w-96 group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-white transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Filter by brand or model..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full pl-16 pr-8 py-6 focus:border-white focus:bg-white/10 outline-none transition-all font-medium"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredCars.map(car => (
            <motion.div 
              key={car.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              onClick={() => { setSelectedCar(car); setActiveImage(0); }}
              className="group cursor-pointer bg-white/[0.02] border border-white/5 rounded-[48px] overflow-hidden hover:border-white/20 hover:bg-white/[0.05] transition-all duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={car.images[0]} 
                  alt={car.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-8 right-8 bg-black/80 backdrop-blur-xl px-6 py-2 rounded-full text-[10px] font-bold border border-white/10 uppercase tracking-[0.2em]">
                  {car.specs.type}
                </div>
              </div>
              <div className="p-10">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <p className="text-white/20 text-[10px] uppercase tracking-[0.4em] font-bold mb-2">{car.brand}</p>
                    <h3 className="text-4xl font-serif font-bold tracking-tight">{car.name}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-white/20 text-[10px] uppercase tracking-widest mb-1">Daily</p>
                    <p className="text-3xl font-bold">₹{car.price}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-8">
                  <div className="flex flex-col gap-1">
                    <p className="text-[10px] uppercase text-white/20 font-bold tracking-widest">Fuel</p>
                    <p className="text-xs font-bold text-white/60">{car.specs.fuel}</p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="text-[10px] uppercase text-white/20 font-bold tracking-widest">Seats</p>
                    <p className="text-xs font-bold text-white/60">{car.specs.seats}</p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="text-[10px] uppercase text-white/20 font-bold tracking-widest">Drive</p>
                    <p className="text-xs font-bold text-white/60">{car.specs.transmission}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredCars.length === 0 && (
          <div className="text-center py-40">
            <p className="text-white/40 text-2xl italic font-serif">No cars found matching your search.</p>
          </div>
        )}
      </div>

      {/* Car Modal */}
      <AnimatePresence>
        {selectedCar && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
          >
            <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl" onClick={() => setSelectedCar(null)} />
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative bg-[#0f0f0f] w-full max-w-6xl rounded-[60px] overflow-hidden border border-white/10 flex flex-col md:flex-row max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedCar(null)}
                className="absolute top-8 right-8 z-10 p-3 bg-black/50 rounded-full border border-white/10 hover:bg-white/10 transition-colors"
              >
                <X size={24} />
              </button>

              <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col gap-8">
                <div className="relative aspect-video rounded-[40px] overflow-hidden border border-white/10">
                  <img 
                    src={selectedCar.images[activeImage]} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
                    {selectedCar.images.map((_, idx) => (
                      <button 
                        key={idx}
                        onClick={() => setActiveImage(idx)}
                        className={cn(
                          "w-2.5 h-2.5 rounded-full transition-all",
                          activeImage === idx ? "bg-white w-8" : "bg-white/30"
                        )}
                      />
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-5 gap-4">
                  {selectedCar.images.map((img, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={cn(
                        "aspect-square rounded-2xl overflow-hidden border-2 transition-all",
                        activeImage === idx ? "border-white" : "border-transparent opacity-50 hover:opacity-100"
                      )}
                    >
                      <img src={img} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="w-full md:w-2/5 p-8 md:p-12 bg-white/[0.02] border-l border-white/5 flex flex-col overflow-y-auto">
                <div className="mb-10">
                  <p className="text-white/40 text-xs uppercase tracking-[0.3em] font-bold mb-3">{selectedCar.brand}</p>
                  <h2 className="text-5xl font-serif font-bold mb-6">{selectedCar.name}</h2>
                  <p className="text-white/60 leading-relaxed text-lg">{selectedCar.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-10">
                  {[
                    { label: 'Fuel Type', value: selectedCar.specs.fuel, icon: <Fuel size={18} /> },
                    { label: 'Capacity', value: `${selectedCar.specs.seats} Persons`, icon: <Users size={18} /> },
                    { label: 'Transmission', value: selectedCar.specs.transmission, icon: <Settings2 size={18} /> },
                    { label: 'Category', value: selectedCar.specs.type, icon: null }
                  ].map((spec, i) => (
                    <div key={i} className="p-5 rounded-3xl bg-white/5 border border-white/5">
                      <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest mb-2">{spec.label}</p>
                      <p className="font-bold flex items-center gap-2">{spec.icon} {spec.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-10 border-t border-white/5">
                  <div className="flex justify-between items-end mb-8">
                    <div>
                      <p className="text-white/40 text-xs uppercase tracking-widest font-bold mb-2">Daily Rate</p>
                      <p className="text-5xl font-bold">₹{selectedCar.price}</p>
                    </div>
                    <p className="text-white/40 font-medium mb-1">All inclusive</p>
                  </div>
                  <button 
                    onClick={() => handleWhatsApp(selectedCar)}
                    className="w-full bg-white text-black py-6 rounded-3xl font-bold text-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-4 shadow-2xl shadow-white/10"
                  >
                    <MessageCircle size={28} />
                    Book via WhatsApp
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
