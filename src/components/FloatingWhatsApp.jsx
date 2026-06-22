import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  return (
    <motion.a 
      initial={{ scale: 0 }} 
      animate={{ scale: 1 }} 
      transition={{ delay: 1, type: 'spring' }}
      href="https://wa.me/2348164555450" 
      target="_blank" 
      rel="noreferrer"
      className="fixed bottom-8 right-8 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-[0_0_40px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
    >
      <MessageCircle className="w-8 h-8" />
      <span className="absolute right-full mr-4 bg-white/10 backdrop-blur-xl border border-white/20 text-white text-sm font-bold px-4 py-2 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        Chat with us!
      </span>
    </motion.a>
  );
}