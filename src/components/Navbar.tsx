import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Settings2, MessageCircle, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils';
import { SiteSettings } from '../types';

interface NavbarProps {
  onAdminToggle: () => void;
  isAdmin: boolean;
  settings: SiteSettings;
}

export const Navbar = ({ onAdminToggle, isAdmin, settings }: NavbarProps) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Fleet', path: '/fleet' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'FAQ', path: '/faq' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-white text-black flex items-center justify-center font-bold rounded-lg text-xl group-hover:scale-110 transition-transform">
            {settings.businessName[0]}
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight">{settings.businessName}</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-white",
                location.pathname === link.path ? "text-white" : "text-white/40"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={onAdminToggle}
            className={cn(
              "p-2 rounded-full transition-colors",
              isAdmin ? "bg-white text-black" : "text-white/60 hover:text-white"
            )}
          >
            <Settings2 size={20} />
          </button>
          
          <a 
            href={`https://wa.me/${settings.whatsappNumber}`}
            target="_blank" 
            rel="noreferrer"
            className="hidden md:flex bg-white text-black px-6 py-2 rounded-full font-semibold text-sm hover:bg-white/90 transition-all items-center gap-2"
          >
            <MessageCircle size={18} />
            Book Now
          </a>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-white/5 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-lg font-medium transition-colors",
                    location.pathname === link.path ? "text-white" : "text-white/40"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <a 
                href={`https://wa.me/${settings.whatsappNumber}`}
                target="_blank" 
                rel="noreferrer"
                className="bg-white text-black px-6 py-3 rounded-xl font-bold text-center mt-4"
              >
                Book Now via WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
