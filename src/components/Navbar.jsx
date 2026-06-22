import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logo from '/logo.png';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about-us' },
    { name: 'In Action', href: '#videos' },
    { name: 'Services', href: '#services' },
    { name: 'Our Works', href: '#our-works' },
  ];

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[#0A0A0A]/80 backdrop-blur-2xl shadow-2xl py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <a href="#home" className="flex items-center group">
              <img src={logo} alt="Eco Clean African" className="h-14 w-auto group-hover:scale-105 transition-transform drop-shadow-xl" />
            </a>

            <div className="hidden lg:flex items-center space-x-10">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-sm font-bold uppercase tracking-widest text-gray-300 hover:text-white transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-ecoGreen group-hover:w-full transition-all duration-300 rounded-full" />
                </a>
              ))}
              <a href="#contact-us" className="relative inline-flex items-center justify-center px-8 py-3.5 text-sm font-bold text-white transition-all duration-200 bg-ecoGreen border border-transparent rounded-full hover:bg-emerald-500 hover:shadow-[0_0_30px_rgba(62,160,69,0.4)] hover:-translate-y-1">
                Free Inspection
              </a>
            </div>

            <button 
              className="lg:hidden p-2 rounded-md text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-40 bg-black/95 pt-32 px-6 lg:hidden flex flex-col items-center"
          >
            <div className="flex flex-col space-y-8 text-center w-full max-w-sm">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-4xl font-black text-white hover:text-ecoGreen transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-8 border-t border-white/10 w-full mt-8">
                <a 
                  href="#contact-us" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center w-full px-8 py-4 text-xl font-bold text-white transition-all duration-200 bg-ecoGreen rounded-full hover:bg-emerald-500"
                >
                  Free Inspection
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}