import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Instagram, Facebook, Twitter } from 'lucide-react';
import { SiteSettings } from '../types';

export const Footer = ({ settings }: { settings: SiteSettings }) => {
  return (
    <footer className="border-t border-white/5 py-20 px-6 bg-[#050505]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-white text-black flex items-center justify-center font-bold rounded-lg text-lg">
              {settings.businessName[0]}
            </div>
            <span className="font-serif text-xl font-bold tracking-tight">{settings.businessName}</span>
          </div>
          <p className="text-white/40 max-w-sm leading-relaxed">
            {settings.businessName} is the premier car rental service in Modasa, Gujarat. We provide luxury and economy cars for weddings, tours, and personal use.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-white/40">Quick Links</h4>
          <ul className="space-y-4 text-white/60">
            <li><Link to="/fleet" className="hover:text-white transition-colors">Fleet</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
            <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
            <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-white/40">Contact</h4>
          <ul className="space-y-4 text-white/60">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-1 flex-shrink-0" /> 
              <span>{settings.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle size={16} /> 
              <a href={`https://wa.me/${settings.whatsappNumber}`} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">+{settings.whatsappNumber}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/20 text-sm">
        <p>© 2024 {settings.businessName}. All rights reserved.</p>
        <div className="flex gap-6">
          <a href={settings.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-2"><Instagram size={16} /> Instagram</a>
          <a href={settings.facebookUrl} target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-2"><Facebook size={16} /> Facebook</a>
          <a href="#" className="hover:text-white transition-colors flex items-center gap-2"><Twitter size={16} /> Twitter</a>
        </div>
      </div>
    </footer>
  );
};
