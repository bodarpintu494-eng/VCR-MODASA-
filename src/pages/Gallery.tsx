import React from 'react';
import { motion } from 'framer-motion';

import { SiteSettings } from '../types';

export const Gallery = ({ settings }: { settings: SiteSettings }) => {
  const images = [
    'https://ais-dev-w35npslzra3kq43rfysl7w-525411911263.asia-east1.run.app/api/attachments/ BMW_7_Series_1.png', // New BMW 7 Series
    'https://images.unsplash.com/photo-1621236304191-0d1250068ea9?auto=format&fit=crop&q=80&w=1000', // Fortuner
    'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1000', // Mercedes
    'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1000', // Vintage
    'https://images.unsplash.com/photo-1662544406845-24b7533428aa?auto=format&fit=crop&q=80&w=1000', // Thar
    'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=1000', // Innova
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000', // Luxury
    'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1000', // Jeep
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1000', // Jaguar
    'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=1000'  // Sedan
  ];

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h1 className="text-7xl font-serif font-bold mb-6 tracking-tighter">Gallery</h1>
          <p className="text-white/40 max-w-xl mx-auto text-lg">A visual journey through our premium collection and successful events.</p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="relative group rounded-[40px] overflow-hidden border border-white/10"
            >
              <img 
                src={img} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <p className="text-white font-bold text-lg uppercase tracking-widest">View Full</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 p-12 rounded-[60px] bg-white/5 border border-white/10 text-center">
          <h3 className="text-3xl font-serif font-bold mb-4">Share Your Experience</h3>
          <p className="text-white/40 max-w-xl mx-auto mb-8">Tag us in your photos on Instagram for a chance to be featured in our gallery!</p>
          <a href={settings.instagramUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-white font-bold text-lg hover:gap-4 transition-all">
            Follow @{settings.businessName.replace(/\s+/g, '')}
          </a>
        </div>
      </div>
    </div>
  );
};
