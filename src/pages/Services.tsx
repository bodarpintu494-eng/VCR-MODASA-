import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Briefcase, Map, Plane, Shield, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SiteSettings } from '../types';

export const Services = ({ settings }: { settings: SiteSettings }) => {
  const services = [
    {
      icon: <Heart className="text-white" size={32} />,
      title: 'Wedding Car Rental',
      desc: 'Make your special day even more memorable with our decorated luxury wedding cars. From vintage classics to modern luxury sedans.',
      image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1000'
    },
    {
      icon: <Briefcase className="text-white" size={32} />,
      title: 'Corporate Travel',
      desc: 'Professional transportation solutions for business meetings, conferences, and executive travel in and around Modasa.',
      image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1000'
    },
    {
      icon: <Map className="text-white" size={32} />,
      title: 'Outstation Tours',
      desc: 'Planning a trip to Udaipur, Ahmedabad, or Mount Abu? Our comfortable SUVs and MPVs are perfect for long-distance journeys.',
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1000'
    },
    {
      icon: <Plane className="text-white" size={32} />,
      title: 'Airport Transfers',
      desc: 'Reliable and punctual pickup and drop services for Ahmedabad (AMD) and other nearby airports.',
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1000'
    }
  ];

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1 rounded-full bg-white/10 border border-white/20 text-white/60 text-xs font-bold uppercase tracking-widest mb-6"
          >
            What We Offer
          </motion.div>
          <h1 className="text-7xl font-serif font-bold mb-6 tracking-tighter">Premium Services</h1>
          <p className="text-white/40 max-w-xl mx-auto text-lg">Tailored transportation solutions designed for comfort, style, and reliability.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-[60px] bg-white/5 border border-white/10"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={service.image} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-50" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-12">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-3xl font-serif font-bold mb-4">{service.title}</h3>
                <p className="text-white/40 leading-relaxed text-lg mb-8">{service.desc}</p>
                <Link to="/contact" className="inline-flex items-center gap-2 text-white font-bold hover:gap-4 transition-all">
                  Inquire Now <Shield size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Clock size={24} />, title: '24/7 Availability', desc: 'Book anytime, day or night. Our team is always ready to assist.' },
            { icon: <Shield size={24} />, title: 'Safe & Secure', desc: 'GPS tracked vehicles and verified professional drivers.' },
            { icon: <Map size={24} />, title: 'Flexible Routes', desc: 'Customized travel plans to suit your specific destination.' }
          ].map((item, i) => (
            <div key={i} className="p-10 rounded-[40px] bg-white/5 border border-white/10 text-center">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-6">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold mb-2">{item.title}</h4>
              <p className="text-white/40 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
