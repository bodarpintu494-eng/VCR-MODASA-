import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { SiteSettings } from '../types';

export const FAQ = ({ settings }: { settings: SiteSettings }) => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const faqs = [
    {
      q: 'How do I book a car?',
      a: 'You can book a car directly through our WhatsApp link. Simply choose your car from the fleet, click "Book via WhatsApp", and send us your travel dates and requirements.'
    },
    {
      q: 'What documents are required for rental?',
      a: 'For self-drive (if available), we require a valid driving license, Aadhar card, and a security deposit. For chauffeur-driven cars, no documents are required from your side.'
    },
    {
      q: 'Do you provide cars for weddings outside Modasa?',
      a: 'Yes, we provide luxury wedding cars for locations across Gujarat and Rajasthan. Additional outstation charges may apply based on the distance.'
    },
    {
      q: 'Is fuel included in the rental price?',
      a: 'Typically, fuel is not included for self-drive rentals. For chauffeur-driven wedding or tour packages, we offer both fuel-inclusive and fuel-exclusive options.'
    },
    {
      q: 'What is your cancellation policy?',
      a: 'Cancellations made 48 hours before the booking time are eligible for a full refund of the advance. Cancellations within 48 hours may incur a small fee.'
    }
  ];

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-24">
          <h1 className="text-7xl font-serif font-bold mb-6 tracking-tighter">FAQ</h1>
          <p className="text-white/40 text-lg">Everything you need to know about our premium car rental services.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-[32px] bg-white/5 border border-white/10 overflow-hidden">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-8 flex justify-between items-center text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-xl font-serif font-bold">{faq.q}</span>
                {openIndex === i ? <Minus size={20} /> : <Plus size={20} />}
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-8 pt-0 text-white/60 leading-relaxed text-lg border-t border-white/5">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 rounded-[60px] bg-white/5 border border-white/10 text-center">
          <h3 className="text-2xl font-serif font-bold mb-4">Still have questions?</h3>
          <p className="text-white/40 mb-8">Contact our support team directly via WhatsApp for instant help.</p>
          <a 
            href={`https://wa.me/${settings.whatsappNumber}`} 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform"
          >
            Chat with Us
          </a>
        </div>
      </div>
    </div>
  );
};
