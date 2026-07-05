import React from 'react';
import logo from '/logo.png';
import hero from "/hero.webp";

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] pt-32 pb-12 overflow-hidden text-gray-300">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
          <img src={hero} alt="Footer Bg" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
      </div>

      <div className="max-w-[100rem] mx-auto px-6 lg:px-8 relative z-10 mb-20 text-center">
          <h2 className="text-[12vw] font-black text-white/5 tracking-tighter leading-none select-none">
              ECO CLEAN.
          </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          <div className="space-y-8">
            <a href="#home" className="flex items-center group">
              <img src={logo} alt="Eco Clean African" className="h-16 w-auto group-hover:scale-105 transition-transform drop-shadow-xl" />
            </a>
            <p className="text-gray-400 leading-relaxed font-light text-lg">
              Setting the highest standard for living and working spaces everywhere through uncompromising, eco-friendly excellence.
            </p>
          </div>

          <div>
            <h4 className="text-white font-black text-sm mb-8 uppercase tracking-[0.2em]">Navigation</h4>
            <ul className="space-y-5">
              <li><a href="#home" className="text-gray-400 hover:text-ecoGreen transition-colors font-medium">Home</a></li>
              <li><a href="#about-us" className="text-gray-400 hover:text-ecoGreen transition-colors font-medium">Our Story</a></li>
              <li><a href="#videos" className="text-gray-400 hover:text-ecoGreen transition-colors font-medium">Brand Films & Skits</a></li>
              <li><a href="#contact-us" className="text-gray-400 hover:text-ecoGreen transition-colors font-medium">Book Inspection</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-sm mb-8 uppercase tracking-[0.2em]">Services</h4>
            <ul className="space-y-5">
              <li><a href="#services" className="text-gray-400 hover:text-ecoGold transition-colors font-medium">Corporate Cleaning</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-ecoGold transition-colors font-medium">Luxury Residences</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-ecoGold transition-colors font-medium">Post Construction</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-ecoGold transition-colors font-medium">Facility Management</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-sm mb-8 uppercase tracking-[0.2em]">Connect</h4>
            <div className="flex gap-4 mb-8">
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-ecoGreen hover:border-ecoGreen transition-all text-white">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-ecoGreen hover:border-ecoGreen transition-all text-white">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-ecoGreen hover:border-ecoGreen transition-all text-white">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-ecoGreen hover:border-ecoGreen transition-all text-white">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-gray-500 font-medium">
            &copy; {new Date().getFullYear()} Eco Clean Africa. Premium Facility Management.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="flex gap-6 text-gray-500 font-medium text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
            
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-ecoGreen/50 transition-all duration-300 group">
              <span className="text-gray-500 text-[10px] uppercase tracking-wider">Site by</span>
              <a 
                href="https://resourcexity.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-300 font-bold tracking-wide group-hover:text-ecoGreen transition-colors duration-300 text-xs"
              >
                Resourcexity
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}