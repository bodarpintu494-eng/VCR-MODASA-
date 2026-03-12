import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, MapPin, Award } from 'lucide-react';
import { SiteSettings } from '../types';

export const About = ({ settings }: { settings: SiteSettings }) => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-7xl font-serif font-bold mb-8 tracking-tighter">Our Story</h1>
            <p className="text-xl text-white/60 leading-relaxed mb-8">
              Founded in Modasa, {settings.businessName} began with a simple vision: to provide the most premium car rental experience in Gujarat. 
            </p>
            <p className="text-lg text-white/40 leading-relaxed mb-10">
              We understand that a car is more than just a mode of transport—it's a statement. Whether it's for your wedding day, a high-profile business meeting, or a luxury tour, we ensure you arrive in style and comfort.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-4xl font-serif font-bold mb-1">10+</p>
                <p className="text-white/40 uppercase tracking-widest text-[10px] font-bold">Years Experience</p>
              </div>
              <div>
                <p className="text-4xl font-serif font-bold mb-1">5000+</p>
                <p className="text-white/40 uppercase tracking-widest text-[10px] font-bold">Successful Trips</p>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative aspect-square rounded-[60px] overflow-hidden border border-white/10"
          >
            <img 
              src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1000" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-32">
          {[
            { icon: <Shield size={32} />, title: 'Safety First', desc: 'All our vehicles undergo rigorous safety checks before every rental.' },
            { icon: <Users size={32} />, title: 'Expert Drivers', desc: 'Professional, uniformed chauffeurs available for a premium experience.' },
            { icon: <MapPin size={32} />, title: 'Local Expertise', desc: 'Deep knowledge of Modasa and surrounding Gujarat regions.' },
            { icon: <Award size={32} />, title: 'Quality Service', desc: 'Award-winning customer support available 24/7 for your needs.' }
          ].map((item, i) => (
            <div key={i} className="p-10 rounded-[40px] bg-white/5 border border-white/10 text-center">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-white text-black rounded-[60px] p-12 md:p-24 text-center">
          <h2 className="text-5xl font-serif font-bold mb-8">Our Mission</h2>
          <p className="text-2xl max-w-4xl mx-auto leading-relaxed">
            "To provide unparalleled luxury mobility solutions that exceed customer expectations through quality, integrity, and innovation."
          </p>
        </div>
      </div>
    </div>
  );
};
