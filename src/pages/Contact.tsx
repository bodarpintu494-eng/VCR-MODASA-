import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle, Clock } from 'lucide-react';
import { SiteSettings } from '../types';

export const Contact = ({ settings }: { settings: SiteSettings }) => {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h1 className="text-7xl font-serif font-bold mb-6 tracking-tighter">Get in Touch</h1>
          <p className="text-white/40 max-w-xl mx-auto text-lg">Have questions or ready to book? Our team is here to assist you 24/7.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="p-10 rounded-[40px] bg-white/5 border border-white/10 flex items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0">
                <MapPin size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Our Location</h3>
                <p className="text-white/40 leading-relaxed">
                  {settings.businessName} HQ<br />
                  {settings.address}
                </p>
              </div>
            </div>

            <div className="p-10 rounded-[40px] bg-white/5 border border-white/10 flex items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0">
                <Phone size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Phone & WhatsApp</h3>
                <p className="text-white/40 leading-relaxed mb-4">
                  Available for calls and messages 24/7.
                </p>
                <a 
                  href={`https://wa.me/${settings.whatsappNumber}`}
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-white font-bold hover:gap-4 transition-all"
                >
                  +{settings.whatsappNumber} <MessageCircle size={18} />
                </a>
              </div>
            </div>

            <div className="p-10 rounded-[40px] bg-white/5 border border-white/10 flex items-start gap-6">
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0">
                <Clock size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Business Hours</h3>
                <p className="text-white/40 leading-relaxed">
                  Monday - Sunday: 24 Hours<br />
                  Office Visits: 9:00 AM - 8:00 PM
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/5 border border-white/10 rounded-[40px] p-10 md:p-12"
          >
            <h3 className="text-3xl font-serif font-bold mb-8">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-white outline-none transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Phone Number</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-white outline-none transition-all" placeholder="+91 ..." />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-white outline-none transition-all appearance-none">
                  <option>Car Booking</option>
                  <option>Wedding Inquiry</option>
                  <option>Business Partnership</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Message</label>
                <textarea className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-white outline-none transition-all h-32 resize-none" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full bg-white text-black py-5 rounded-2xl font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
