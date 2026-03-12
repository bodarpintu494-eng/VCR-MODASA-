import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { 
  Plus, 
  X, 
  Camera, 
  Trash2, 
  Edit,
  Settings2,
  Globe,
  Car as CarIcon,
  Save
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Fleet } from './pages/Fleet';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Gallery } from './pages/Gallery';
import { Services } from './pages/Services';
import { FAQ } from './pages/FAQ';
import { CarData, SiteSettings } from './types';

// --- Initial Data ---
const DEFAULT_SETTINGS: SiteSettings = {
  whatsappNumber: '919999999999',
  address: 'VCR MODASA HQ, Main Road, Near City Center, Modasa, Gujarat 383315',
  email: 'contact@vcrmodasa.com',
  businessName: 'VCR MODASA',
  instagramUrl: 'https://instagram.com/vcrmodasa',
  facebookUrl: 'https://facebook.com/vcrmodasa'
};
const INITIAL_CARS: CarData[] = [
  {
    id: '6',
    name: 'BMW 7 Series Luxury',
    brand: 'BMW',
    price: 35000,
    images: [
      'https://ais-dev-w35npslzra3kq43rfysl7w-525411911263.asia-east1.run.app/api/attachments/ BMW_7_Series_1.png',
      'https://ais-dev-w35npslzra3kq43rfysl7w-525411911263.asia-east1.run.app/api/attachments/ BMW_7_Series_2.png',
      'https://ais-dev-w35npslzra3kq43rfysl7w-525411911263.asia-east1.run.app/api/attachments/ BMW_7_Series_3.png',
      'https://ais-dev-w35npslzra3kq43rfysl7w-525411911263.asia-east1.run.app/api/attachments/ BMW_7_Series_4.png',
      'https://ais-dev-w35npslzra3kq43rfysl7w-525411911263.asia-east1.run.app/api/attachments/ BMW_7_Series_5.png'
    ],
    specs: { fuel: 'Petrol', seats: 4, transmission: 'Automatic', type: 'Luxury' },
    description: 'The ultimate statement of luxury and technology. The BMW 7 Series offers unparalleled comfort and presence for your most important occasions in Modasa.',
  },
  {
    id: '1',
    name: 'Vintage Wedding Special',
    brand: 'Rolls Royce Replica',
    price: 15000,
    images: [
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1000',
    ],
    specs: { fuel: 'Petrol', seats: 4, transmission: 'Manual', type: 'Vintage' },
    description: 'A classic masterpiece for your special day. Make your wedding entrance unforgettable with this timeless beauty.',
  },
  {
    id: '2',
    name: 'Mercedes-Benz E-Class',
    brand: 'Mercedes-Benz',
    price: 12000,
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1000',
    ],
    specs: { fuel: 'Petrol', seats: 4, transmission: 'Automatic', type: 'Luxury' },
    description: 'The pinnacle of automotive luxury. Experience first-class travel on the road for corporate and wedding events.',
  },
  {
    id: '3',
    name: 'Mahindra Thar 4x4',
    brand: 'Mahindra',
    price: 4500,
    images: [
      'https://images.unsplash.com/photo-1662544406845-24b7533428aa?auto=format&fit=crop&q=80&w=1000',
    ],
    specs: { fuel: 'Diesel', seats: 4, transmission: 'Manual', type: 'Off-road' },
    description: 'Dominate any terrain with the legendary Thar. Perfect for adventure trips and making a bold statement.',
  },
  {
    id: '4',
    name: 'Toyota Innova Hycross',
    brand: 'Toyota',
    price: 5000,
    images: [
      'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=1000',
    ],
    specs: { fuel: 'Hybrid', seats: 7, transmission: 'Automatic', type: 'MPV' },
    description: 'Unmatched comfort and efficiency. The perfect family cruiser for long-distance tours and airport transfers.',
  },
  {
    id: '5',
    name: 'Fortuner Legender',
    brand: 'Toyota',
    price: 6500,
    images: [
      'https://images.unsplash.com/photo-1621236304191-0d1250068ea9?auto=format&fit=crop&q=80&w=1000',
    ],
    specs: { fuel: 'Diesel', seats: 7, transmission: 'Automatic', type: 'SUV' },
    description: 'The ultimate SUV for luxury and power. A favorite for VIP travel and high-profile weddings in Modasa.',
  }
];

const AdminPanel = ({ 
  cars, 
  settings,
  onAddCar, 
  onUpdateCar, 
  onDeleteCar, 
  onUpdateSettings,
  onClose 
}: { 
  cars: CarData[], 
  settings: SiteSettings,
  onAddCar: (car: CarData) => void, 
  onUpdateCar: (car: CarData) => void,
  onDeleteCar: (id: string) => void,
  onUpdateSettings: (settings: SiteSettings) => void,
  onClose: () => void 
}) => {
  const [activeTab, setActiveTab] = useState<'fleet' | 'settings'>('fleet');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newCar, setNewCar] = useState<Partial<CarData>>({
    name: '',
    brand: '',
    price: 0,
    images: [],
    specs: { fuel: 'Petrol', seats: 5, transmission: 'Manual', type: 'Sedan' },
    description: ''
  });

  const [tempSettings, setTempSettings] = useState<SiteSettings>(settings);

  const onDrop = (acceptedFiles: File[]) => {
    const urls = acceptedFiles.map(file => URL.createObjectURL(file));
    setNewCar(prev => ({
      ...prev,
      images: [...(prev.images || []), ...urls].slice(0, 5)
    }));
  };

  const { getRootProps, getInputProps } = useDropzone({ 
    onDrop, 
    accept: { 'image/*': [] },
    maxFiles: 5,
    multiple: true
  } as any);

  const handleSubmitCar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCar.name || !newCar.brand || !newCar.price) return;
    
    if (editingId) {
      onUpdateCar({ ...newCar as CarData, id: editingId });
      setEditingId(null);
    } else {
      onAddCar({
        ...newCar as CarData,
        id: Math.random().toString(36).substr(2, 9),
      });
    }
    
    setNewCar({
      name: '',
      brand: '',
      price: 0,
      images: [],
      specs: { fuel: 'Petrol', seats: 5, transmission: 'Manual', type: 'Sedan' },
      description: ''
    });
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(tempSettings);
    alert('Settings saved successfully!');
  };

  const startEdit = (car: CarData) => {
    setEditingId(car.id);
    setNewCar(car);
    setActiveTab('fleet');
  };

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      className="fixed inset-y-0 right-0 z-[110] w-full max-w-xl bg-[#0f0f0f] border-l border-white/10 p-8 overflow-y-auto shadow-2xl"
    >
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-serif font-bold">Admin Dashboard</h2>
        <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
          <X size={24} />
        </button>
      </div>

      <div className="flex gap-4 mb-10 p-1 bg-white/5 rounded-2xl">
        <button 
          onClick={() => setActiveTab('fleet')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${activeTab === 'fleet' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}
        >
          <CarIcon size={18} /> Fleet
        </button>
        <button 
          onClick={() => setActiveTab('settings')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${activeTab === 'settings' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}
        >
          <Globe size={18} /> Settings
        </button>
      </div>

      {activeTab === 'fleet' ? (
        <>
          <form onSubmit={handleSubmitCar} className="space-y-6 mb-12">
            <h3 className="text-xl font-serif font-bold mb-4">{editingId ? 'Edit Car' : 'Add New Car'}</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/40 font-bold">Brand</label>
                <input 
                  type="text" 
                  value={newCar.brand}
                  onChange={e => setNewCar({...newCar, brand: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-white outline-none transition-colors"
                  placeholder="e.g. Toyota"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/40 font-bold">Model Name</label>
                <input 
                  type="text" 
                  value={newCar.name}
                  onChange={e => setNewCar({...newCar, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-white outline-none transition-all"
                  placeholder="e.g. Fortuner"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-white/40 font-bold">Price per Day (₹)</label>
              <input 
                type="number" 
                value={newCar.price}
                onChange={e => setNewCar({...newCar, price: Number(e.target.value)})}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-white outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-white/40 font-bold">Photos (Max 5)</label>
              <div {...getRootProps()} className="border-2 border-dashed border-white/10 rounded-2xl p-8 text-center cursor-pointer hover:border-white/30 transition-all bg-white/[0.02]">
                <input {...getInputProps()} />
                <Camera className="mx-auto mb-4 text-white/40" size={32} />
                <p className="text-white/60">Drag & drop or click to upload</p>
              </div>
              {newCar.images && newCar.images.length > 0 && (
                <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                  {newCar.images.map((img, idx) => (
                    <div key={idx} className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border border-white/10">
                      <img src={img} className="w-full h-full object-cover" />
                      <button 
                        type="button"
                        onClick={() => setNewCar(prev => ({ ...prev, images: prev.images?.filter((_, i) => i !== idx) }))}
                        className="absolute top-1 right-1 bg-black/50 p-1 rounded-full hover:bg-red-500 transition-colors"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-white/40 font-bold">Description</label>
              <textarea 
                value={newCar.description}
                onChange={e => setNewCar({...newCar, description: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-white outline-none transition-all h-24 resize-none"
                placeholder="Tell us about this car..."
              />
            </div>

            <div className="flex gap-4">
              <button 
                type="submit"
                className="flex-1 bg-white text-black py-4 rounded-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                {editingId ? <Edit size={20} /> : <Plus size={20} />}
                {editingId ? 'Update Car' : 'Add to Fleet'}
              </button>
              {editingId && (
                <button 
                  type="button"
                  onClick={() => { setEditingId(null); setNewCar({ name: '', brand: '', price: 0, images: [], specs: { fuel: 'Petrol', seats: 5, transmission: 'Manual', type: 'Sedan' }, description: '' }); }}
                  className="px-6 bg-white/5 border border-white/10 rounded-xl font-bold hover:bg-white/10 transition-all"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="border-t border-white/10 pt-10">
            <h3 className="text-xl font-serif font-bold mb-6">Current Fleet ({cars.length})</h3>
            <div className="space-y-4">
              {cars.map(car => (
                <div key={car.id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-4">
                    <img src={car.images[0]} className="w-12 h-12 rounded-lg object-cover" />
                    <div>
                      <p className="font-bold">{car.name}</p>
                      <p className="text-xs text-white/40">₹{car.price}/day</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => startEdit(car)}
                      className="p-2 text-white/40 hover:text-white transition-colors"
                    >
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => onDeleteCar(car.id)}
                      className="p-2 text-white/40 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <form onSubmit={handleSaveSettings} className="space-y-6">
          <h3 className="text-xl font-serif font-bold mb-4">Site Settings</h3>
          
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-white/40 font-bold">Business Name</label>
            <input 
              type="text" 
              value={tempSettings.businessName}
              onChange={e => setTempSettings({...tempSettings, businessName: e.target.value})}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-white outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-white/40 font-bold">WhatsApp Number (with country code)</label>
            <input 
              type="text" 
              value={tempSettings.whatsappNumber}
              onChange={e => setTempSettings({...tempSettings, whatsappNumber: e.target.value})}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-white outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-white/40 font-bold">Email Address</label>
            <input 
              type="email" 
              value={tempSettings.email}
              onChange={e => setTempSettings({...tempSettings, email: e.target.value})}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-white outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-white/40 font-bold">Full Address</label>
            <textarea 
              value={tempSettings.address}
              onChange={e => setTempSettings({...tempSettings, address: e.target.value})}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-white outline-none transition-all h-24 resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-white/40 font-bold">Instagram URL</label>
              <input 
                type="text" 
                value={tempSettings.instagramUrl}
                onChange={e => setTempSettings({...tempSettings, instagramUrl: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-white outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-white/40 font-bold">Facebook URL</label>
              <input 
                type="text" 
                value={tempSettings.facebookUrl}
                onChange={e => setTempSettings({...tempSettings, facebookUrl: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-white outline-none transition-all"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-white text-black py-4 rounded-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <Save size={20} /> Save Settings
          </button>
        </form>
      )}
    </motion.div>
  );
};

export default function App() {
  const [cars, setCars] = useState<CarData[]>(() => {
    const saved = localStorage.getItem('vcr_fleet');
    return saved ? JSON.parse(saved) : INITIAL_CARS;
  });

  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('vcr_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('vcr_fleet', JSON.stringify(cars));
  }, [cars]);

  useEffect(() => {
    localStorage.setItem('vcr_settings', JSON.stringify(settings));
  }, [settings]);

  return (
    <Router>
      <div className="min-h-screen bg-[#050505] text-white">
        <Navbar 
          onAdminToggle={() => setIsAdminOpen(!isAdminOpen)} 
          isAdmin={isAdminOpen} 
          settings={settings}
        />
        
        <Routes>
          <Route path="/" element={<Home cars={cars} settings={settings} />} />
          <Route path="/fleet" element={<Fleet cars={cars} settings={settings} />} />
          <Route path="/services" element={<Services settings={settings} />} />
          <Route path="/about" element={<About settings={settings} />} />
          <Route path="/contact" element={<Contact settings={settings} />} />
          <Route path="/gallery" element={<Gallery settings={settings} />} />
          <Route path="/faq" element={<FAQ settings={settings} />} />
        </Routes>

        <Footer settings={settings} />

        <AnimatePresence>
          {isAdminOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsAdminOpen(false)}
                className="fixed inset-0 z-[105] bg-black/60 backdrop-blur-sm"
              />
              <AdminPanel 
                cars={cars}
                settings={settings}
                onAddCar={(car) => setCars([...cars, car])}
                onUpdateCar={(updatedCar) => setCars(cars.map(c => c.id === updatedCar.id ? updatedCar : c))}
                onDeleteCar={(id) => setCars(cars.filter(c => c.id !== id))}
                onUpdateSettings={setSettings}
                onClose={() => setIsAdminOpen(false)}
              />
            </>
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
}
