import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Star, Shield, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CarData, SiteSettings } from '../types';

interface HomeProps {
  cars: CarData[];
  settings: SiteSettings;
}

export const Home = ({ cars, settings }: HomeProps) => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-30 scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-6 py-2 rounded-full bg-white/10 border border-white/20 text-white font-bold uppercase tracking-[0.3em] text-[10px] mb-12"
          >
            {settings.businessName} • EST. 2014
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[12vw] md:text-[8vw] font-serif font-bold mb-12 tracking-tighter leading-[0.85] uppercase"
          >
            The Art of <br /> <span className="italic text-white/40">Luxury</span> Travel
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-2xl text-white/40 max-w-2xl mx-auto mb-16 font-medium"
          >
            Modasa's most exclusive car rental fleet. Experience unmatched elegance for every journey.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-8"
          >
            <Link to="/fleet" className="group relative px-12 py-6 overflow-hidden rounded-full bg-white text-black font-bold text-xl transition-all hover:scale-105">
              <span className="relative z-10">Explore Fleet</span>
              <div className="absolute inset-0 bg-black/5 translate-y-full group-hover:translate-y-0 transition-transform" />
            </Link>
            <Link to="/services" className="px-12 py-6 rounded-full border border-white/20 font-bold text-xl hover:bg-white/10 transition-all">
              Our Services
            </Link>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/20"
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent mx-auto" />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div>
            <p className="text-4xl md:text-6xl font-serif font-bold mb-2">50+</p>
            <p className="text-white/40 uppercase tracking-widest text-xs font-bold">Luxury Cars</p>
          </div>
          <div>
            <p className="text-4xl md:text-6xl font-serif font-bold mb-2">1k+</p>
            <p className="text-white/40 uppercase tracking-widest text-xs font-bold">Happy Clients</p>
          </div>
          <div>
            <p className="text-4xl md:text-6xl font-serif font-bold mb-2">24/7</p>
            <p className="text-white/40 uppercase tracking-widest text-xs font-bold">Support</p>
          </div>
          <div>
            <p className="text-4xl md:text-6xl font-serif font-bold mb-2">100%</p>
            <p className="text-white/40 uppercase tracking-widest text-xs font-bold">Satisfaction</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-serif font-bold mb-6">Why Choose {settings.businessName}?</h2>
            <p className="text-white/40 max-w-xl mx-auto">We redefine the car rental experience with our commitment to quality, safety, and customer service.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Star className="text-white" size={32} />, title: 'Premium Fleet', desc: 'Handpicked selection of the world\'s most prestigious car brands.' },
              { icon: <Shield className="text-white" size={32} />, title: 'Fully Insured', desc: 'Your safety is our priority. All vehicles are fully insured and maintained.' },
              { icon: <Clock className="text-white" size={32} />, title: 'Flexible Rental', desc: 'From hourly to monthly rentals, we adapt to your specific needs.' }
            ].map((feature, i) => (
              <div key={i} className="p-10 rounded-[40px] bg-white/5 border border-white/10 hover:border-white/30 transition-all group">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4">{feature.title}</h3>
                <p className="text-white/40 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Fleet Preview */}
      <section className="py-32 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-5xl font-serif font-bold mb-4">Featured Fleet</h2>
              <p className="text-white/40">A glimpse into our exclusive collection.</p>
            </div>
            <Link to="/fleet" className="text-white font-bold flex items-center gap-2 hover:gap-4 transition-all">
              View All <ChevronRight size={20} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cars.slice(0, 3).map(car => (
              <div key={car.id} className="group relative aspect-[4/5] rounded-[40px] overflow-hidden border border-white/10">
                <img src={car.images[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute bottom-10 left-10 right-10">
                  <p className="text-white/40 text-xs uppercase tracking-widest font-bold mb-2">{car.brand}</p>
                  <h3 className="text-3xl font-serif font-bold mb-4">{car.name}</h3>
                  <Link to="/fleet" className="inline-flex items-center gap-2 text-white font-bold text-sm">
                    View Details <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-serif font-bold mb-6">Simple Booking Process</h2>
            <p className="text-white/40">Three easy steps to get behind the wheel of your dream car.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: '01', title: 'Choose Your Car', desc: 'Browse our extensive fleet and select the vehicle that perfectly matches your occasion.' },
              { step: '02', title: 'Book via WhatsApp', desc: 'Send us a direct message with your dates and requirements for instant confirmation.' },
              { step: '03', title: 'Enjoy the Drive', desc: 'Pick up your car or have it delivered to your doorstep. Experience pure driving pleasure.' }
            ].map((item, i) => (
              <div key={i} className="relative p-10 rounded-[40px] bg-white/5 border border-white/10 group hover:bg-white/10 transition-all">
                <span className="text-8xl font-serif font-bold text-white/5 absolute top-4 right-8 group-hover:text-white/10 transition-colors">{item.step}</span>
                <h3 className="text-2xl font-serif font-bold mb-4 relative z-10">{item.title}</h3>
                <p className="text-white/40 leading-relaxed relative z-10">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-serif font-bold mb-6">What Our Clients Say</h2>
            <p className="text-white/40">Real stories from our valued customers in Modasa.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Rajesh Patel', role: 'Business Owner', text: 'The Fortuner Legender was in pristine condition. Excellent service for my daughter\'s wedding. Highly recommended!' },
              { name: 'Sneha Shah', role: 'Traveler', text: 'Booked an Innova for a family trip to Udaipur. The driver was professional and the car was very comfortable.' },
              { name: 'Amit Verma', role: 'Corporate Client', text: 'VCR MODASA is my go-to for all corporate travel. Punctual, reliable, and premium vehicles every time.' }
            ].map((item, i) => (
              <div key={i} className="p-10 rounded-[40px] bg-white/5 border border-white/10 italic text-white/60">
                <p className="mb-8 leading-relaxed">"{item.text}"</p>
                <div className="flex items-center gap-4 not-italic">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-bold text-white">
                    {item.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-white">{item.name}</p>
                    <p className="text-xs uppercase tracking-widest text-white/40">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto relative rounded-[60px] overflow-hidden p-12 md:p-24 text-center">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=2000" 
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-black/60" />
          </div>
          <div className="relative z-10">
            <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8">Ready to Start Your Journey?</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto mb-12">Book your dream car today and experience the difference with {settings.businessName}.</p>
            <a 
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-white text-black px-12 py-6 rounded-full font-bold text-xl hover:scale-105 transition-transform"
            >
              Book via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
