import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Phone, Mail, CheckCircle2, 
  Building2, Home, HardHat, Settings, 
  Droplets, ShieldCheck, Leaf, Star, 
  Play, ArrowRight, Menu, X, ChevronRight,
  MessageCircle, Sparkles, Clapperboard
} from 'lucide-react';
//import logo from './logo.png'; // Ensure logo.png is in the same directory
import logo from '/logo.png'

// --- ANIMATION VARIANTS ---
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85, filter: 'blur(10px)' },
  visible: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 0.8, ease: "easeOut" } }
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Video Modal State
  const [activeVideo, setActiveVideo] = useState(null);

  const { scrollYProgress } = useScroll();
  
  // Parallax scroll effects
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '60%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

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
    <div className="font-sans text-gray-800 bg-[#0A0A0A] overflow-x-hidden selection:bg-ecoGreen selection:text-white">
      
      {/* --- FLOATING WHATSAPP BUTTON --- */}
      <motion.a 
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1, type: 'spring' }}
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

      {/* --- FULL SCREEN VIDEO MODAL --- */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div 
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-12"
          >
            <button 
              onClick={() => setActiveVideo(null)}
              className="absolute top-8 right-8 text-white/50 hover:text-white bg-white/10 p-3 rounded-full transition-all hover:scale-110"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(62,160,69,0.2)]"
            >
              <div className="w-full h-full flex flex-col items-center justify-center text-gray-500">
                 <Clapperboard className="w-16 h-16 mb-4 opacity-50" />
                 <p className="font-bold text-xl uppercase tracking-widest">Video Player: {activeVideo}</p>
                 <p className="text-sm font-light mt-2">Insert optimized HTML5 &lt;video&gt; or YouTube embed here.</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- NEXT-GEN NAVIGATION --- */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[#0A0A0A]/80 backdrop-blur-2xl shadow-2xl py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a href="#home" className="flex items-center group">
              <img src={logo} alt="Eco Clean African" className="h-14 w-auto group-hover:scale-105 transition-transform drop-shadow-xl" />
            </a>

            {/* Desktop Nav */}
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

            {/* Mobile Toggle */}
            <button 
              className="lg:hidden p-2 rounded-md text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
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

      {/* --- 1. HERO SECTION --- */}
      <section id="home" className="relative h-screen min-h-[900px] flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: heroY, scale: imageScale }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=2058&auto=format&fit=crop" 
            alt="Pristine Living Space" 
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 w-full mt-20">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div 
              variants={stagger} initial="hidden" animate="visible"
              className="lg:col-span-8"
            >
              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
                <span className="bg-white/10 backdrop-blur-xl border border-white/20 text-ecoGold px-5 py-2 rounded-full text-xs font-black tracking-[0.2em] uppercase flex items-center gap-2 shadow-2xl">
                  <Sparkles className="w-4 h-4 text-ecoGold" /> Redefining Luxury Cleaning
                </span>
              </motion.div>
              
              <motion.h1 variants={fadeUp} className="text-6xl md:text-8xl lg:text-[7.5rem] font-black text-white leading-[0.9] mb-8 tracking-tighter">
                Immaculate.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-ecoGreen to-emerald-200">Sustainable.</span><br />
                Yours.
              </motion.h1>
              
              <motion.p variants={fadeUp} className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl leading-relaxed font-light">
                Premium facility management and eco-conscious detailing for the most exclusive homes and corporate spaces.
              </motion.p>
              
              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-5">
                <a href="#videos" className="bg-white text-black px-8 py-5 rounded-full font-black text-lg transition-all flex items-center justify-center gap-3 group hover:scale-105">
                  Watch Us Work
                  <Play className="w-5 h-5 group-hover:scale-110 transition-transform fill-black" />
                </a>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
              className="hidden lg:flex lg:col-span-4 relative h-full flex-col justify-center gap-8"
            >
              <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-8 rounded-[2rem] shadow-2xl transform translate-x-12 hover:-translate-x-2 transition-transform duration-700">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-ecoGold/20 p-4 rounded-2xl"><Building2 className="text-ecoGold w-8 h-8" /></div>
                  <h4 className="text-white font-black text-2xl">500+ Spaces</h4>
                </div>
                <p className="text-gray-400 text-base">Perfected and managed across premier districts.</p>
              </div>

              <div className="bg-gradient-to-br from-ecoGreen to-emerald-700 p-8 rounded-[2rem] shadow-[0_20px_50px_rgba(62,160,69,0.3)] transform -translate-x-8 hover:translate-x-2 transition-transform duration-700">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-white/20 p-4 rounded-2xl"><ShieldCheck className="text-white w-8 h-8" /></div>
                  <h4 className="text-white font-black text-2xl">100% Eco-Safe</h4>
                </div>
                <p className="text-emerald-100 text-base">Hospital-grade sanitization that protects your family and the planet.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- INFINITE IMAGE MARQUEE --- */}
      <section className="py-12 bg-[#0A0A0A] border-y border-white/5 overflow-hidden">
        <div className="relative flex w-full max-w-[100vw] overflow-hidden">
           <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10" />
           <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10" />
           
           <div className="flex w-max animate-marquee gap-6 px-6">
              {[...Array(2)].map((_, i) => (
                <React.Fragment key={i}>
                  <img src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=800&auto=format&fit=crop" className="h-48 w-80 object-cover rounded-2xl opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer" alt="Clean Space" />
                  <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop" className="h-48 w-80 object-cover rounded-2xl opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer" alt="Office Cleaning" />
                  <img src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=800&auto=format&fit=crop" className="h-48 w-80 object-cover rounded-2xl opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer" alt="Janitorial" />
                  <img src="https://images.unsplash.com/photo-1616489953149-ffcb93e625a6?q=80&w=800&auto=format&fit=crop" className="h-48 w-80 object-cover rounded-2xl opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer" alt="Corporate" />
                  <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop" className="h-48 w-80 object-cover rounded-2xl opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer" alt="Post Construction" />
                </React.Fragment>
              ))}
           </div>
        </div>
      </section>

      {/* --- 2. ABOUT US (BENTO GRID) --- */}
      <section id="about-us" className="py-32 bg-white relative rounded-t-[3rem] -mt-8 z-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger}>
              <motion.span variants={fadeUp} className="text-ecoGreen font-black tracking-[0.2em] uppercase text-sm mb-4 block">The Eco Clean Standard</motion.span>
              <motion.h2 variants={fadeUp} className="text-5xl md:text-7xl font-black text-[#00386B] mb-8 leading-[1.1] tracking-tight">
                We Don't Just Clean.<br/>We <span className="italic font-light">Elevate.</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-xl text-gray-600 mb-10 leading-relaxed font-light">
                Trading as Eco Clean Africa, we are built on the foundation of uncompromising trust, obsessive attention to detail, and a strict commitment to the environment. 
              </motion.p>
              
              <motion.div variants={fadeUp} className="grid sm:grid-cols-2 gap-6 mb-12">
                {[
                  "Elite Vetted Staff",
                  "Military Punctuality",
                  "100% Non-Toxic Agents",
                  "Multi-Point QA Audits"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 bg-gray-50 p-5 rounded-2xl border border-gray-100 hover:border-ecoGreen/30 transition-colors group">
                    <div className="bg-white p-2 rounded-full shadow-sm group-hover:scale-110 transition-transform">
                       <CheckCircle2 className="w-6 h-6 text-ecoGreen" />
                    </div>
                    <span className="text-gray-900 font-bold">{item}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger}
              className="grid grid-cols-2 gap-4 h-[600px]"
            >
               <motion.div variants={scaleIn} className="col-span-1 row-span-2 rounded-[2rem] overflow-hidden relative group">
                  <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop" alt="Premium Service" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
               </motion.div>
               <motion.div variants={scaleIn} className="col-span-1 row-span-1 rounded-[2rem] overflow-hidden relative group">
                  <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1974&auto=format&fit=crop" alt="Office Sanitization" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
               </motion.div>
               <motion.div variants={scaleIn} className="col-span-1 row-span-1 rounded-[2rem] overflow-hidden relative group bg-ecoBlue flex flex-col items-center justify-center text-center p-6 shadow-inner">
                  <span className="text-6xl font-black text-white mb-2">10+</span>
                  <span className="text-ecoGold font-bold uppercase tracking-widest text-sm">Years of Excellence</span>
               </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* --- NEW: CINEMATIC VIDEO & SKITS SECTION --- */}
      <section id="videos" className="py-32 bg-[#0A0A0A] relative z-20 overflow-hidden">
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-ecoGreen/5 rounded-full blur-[120px] pointer-events-none" />
         
         <div className="max-w-[100rem] mx-auto px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
               <motion.span initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-ecoGreen font-black tracking-[0.2em] uppercase text-sm mb-4 block flex items-center justify-center gap-2">
                  <Clapperboard className="w-4 h-4" /> In Motion
               </motion.span>
               <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-5xl md:text-7xl font-black text-white tracking-tight">
                 Watch Us Work.
               </motion.h2>
               <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-gray-400 mt-6 text-xl font-light">
                 Experience the Eco Clean standard through our latest brand campaigns and behind-the-scenes transformations.
               </motion.p>
            </div>

            <motion.div 
               initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
               className="relative w-full aspect-video md:aspect-[21/9] rounded-[2rem] overflow-hidden group border border-white/10 shadow-2xl bg-gray-900 cursor-pointer mb-6"
               onClick={() => setActiveVideo("Main Brand Campaign")}
            >
               <img src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=2070&auto=format&fit=crop" alt="Main Campaign Video" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-40 transition-all duration-1000" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
               
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 md:w-32 md:h-32 bg-ecoGreen/90 backdrop-blur-md text-white rounded-full flex items-center justify-center group-hover:scale-110 shadow-[0_0_60px_rgba(62,160,69,0.6)] transition-all duration-500 relative">
                     <Play className="w-10 h-10 md:w-14 md:h-14 ml-2" fill="currentColor" />
                     <span className="absolute inset-0 rounded-full border-2 border-ecoGreen animate-ping opacity-50"></span>
                  </div>
               </div>

               <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12">
                  <span className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white text-xs font-bold uppercase tracking-widest border border-white/20 mb-4 inline-block">Official Brand Film</span>
                  <h3 className="text-3xl md:text-5xl font-black text-white">The Eco Clean Experience</h3>
               </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {[
                  { title: "Deep Cleaning A Mansion", tag: "Before & After", img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800&auto=format&fit=crop" },
                  { title: "Post-Construction Detail", tag: "Process Skit", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop" },
                  { title: "Eco-Friendly Products Check", tag: "Behind The Scenes", img: "https://images.unsplash.com/photo-1556388275-bb52a13ccfb0?q=80&w=800&auto=format&fit=crop" }
               ].map((skit, i) => (
                  <motion.div 
                     key={i}
                     initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
                     onClick={() => setActiveVideo(skit.title)}
                     className="relative aspect-[9/16] md:aspect-square lg:aspect-[4/5] rounded-[2rem] overflow-hidden group cursor-pointer border border-white/10 bg-gray-900"
                  >
                     <img src={skit.img} alt={skit.title} className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-110 transition-transform duration-700" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                     
                     <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30">
                           <Play className="w-6 h-6 text-white ml-1 fill-white" />
                        </div>
                     </div>

                     <div className="absolute bottom-6 left-6 right-6">
                        <span className="text-ecoGreen text-xs font-black uppercase tracking-widest block mb-2">{skit.tag}</span>
                        <h4 className="text-2xl font-bold text-white leading-tight">{skit.title}</h4>
                     </div>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* --- 3. SERVICES (GIANT CARDS) --- */}
      <section id="services" className="py-32 bg-[#F8F9FA] relative rounded-b-[3rem] z-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
             <div className="max-w-2xl">
               <motion.span initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-ecoGreen font-black tracking-[0.2em] uppercase text-sm mb-4 block">Our Expertise</motion.span>
               <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-5xl md:text-7xl font-black text-[#00386B] tracking-tight">
                 Bespoke Solutions.
               </motion.h2>
             </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Building2, title: "Corporate Spaces", desc: "Executive cleaning for boardrooms, open offices, and high-traffic commercial zones.", img: "https://images.unsplash.com/photo-1616489953149-ffcb93e625a6?q=80&w=2070&auto=format&fit=crop" },
              { icon: Home, title: "Luxury Residences", desc: "White-glove detailed cleaning for premium homes, apartments, and private estates.", img: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=1974&auto=format&fit=crop" },
              { icon: HardHat, title: "Post Construction", desc: "Intensive dust extraction and debris removal to reveal your new build's true beauty.", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2069&auto=format&fit=crop" },
              { icon: Settings, title: "Facility Management", desc: "Holistic, 24/7 management solutions ensuring your complex runs flawlessly.", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" },
              { icon: Droplets, title: "Janitorial Contracts", desc: "Reliable, scheduled daily janitorial deployments for seamless operations.", img: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=2070&auto=format&fit=crop" },
              { icon: Leaf, title: "Eco-Specialized", desc: "Targeted sanitization using 100% biodegradable, sustainable green chemistry.", img: "https://images.unsplash.com/photo-1556388275-bb52a13ccfb0?q=80&w=2070&auto=format&fit=crop" }
            ].map((service, index) => (
              <motion.div 
                key={index}
                initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: index * 0.1, ease: "easeOut" } }
                }}
                className="group relative h-[450px] rounded-[2.5rem] overflow-hidden cursor-pointer"
              >
                <img src={service.img} alt={service.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-[#0A0A0A]/90 transition-opacity duration-500" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="bg-white/10 backdrop-blur-md w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border border-white/20 transform group-hover:-translate-y-4 transition-transform duration-500">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-3xl font-black text-white mb-3 transform group-hover:-translate-y-4 transition-transform duration-500">{service.title}</h3>
                  <p className="text-gray-300 leading-relaxed opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-40 group-hover:-translate-y-4 transition-all duration-500">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. OUR WORKS (MASSIVE MASONRY GALLERY) --- */}
      <section id="our-works" className="py-32 bg-[#0A0A0A] text-white">
        <div className="max-w-[100rem] mx-auto px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-20">
            <span className="text-ecoGold font-black tracking-[0.2em] uppercase text-sm mb-4 block">Visual Proof</span>
            <h2 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter">The Polish.</h2>
            <p className="text-gray-400 text-xl font-light">Swipe through perfection. Our portfolio across the most demanding properties.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[300px]">
            {[
              { img: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=1974&auto=format&fit=crop", title: "Chevron Estate", span: "lg:col-span-2 lg:row-span-2" },
              { img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1974&auto=format&fit=crop", title: "Lekki Phase 1", span: "lg:col-span-1 lg:row-span-1" },
              { img: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=2070&auto=format&fit=crop", title: "Corporate HQ", span: "lg:col-span-1 lg:row-span-2" },
              { img: "https://images.unsplash.com/photo-1616489953149-ffcb93e625a6?q=80&w=2070&auto=format&fit=crop", title: "Tech Hub", span: "lg:col-span-1 lg:row-span-1" },
              { img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2069&auto=format&fit=crop", title: "New Build Villa", span: "lg:col-span-2 lg:row-span-1" },
              { img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop", title: "Medical Center", span: "lg:col-span-2 lg:row-span-1" },
            ].map((work, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`group relative rounded-[2rem] overflow-hidden cursor-pointer ${work.span}`}
              >
                <img src={work.img} alt={work.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale-[30%] group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-3xl font-black text-white mb-2">{work.title}</h3>
                  <div className="w-12 h-1 bg-ecoGreen rounded-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 5. CONTACT US (SPLIT SCREEN GLASS) --- */}
      <section id="contact-us" className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="bg-[#0A0A0A] rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            
            <div className="lg:w-5/12 p-12 md:p-16 relative overflow-hidden flex flex-col justify-between text-white">
               <div className="absolute inset-0 opacity-20">
                  <img src="https://images.unsplash.com/photo-1556388275-bb52a13ccfb0?q=80&w=2070&auto=format&fit=crop" alt="Bg" className="w-full h-full object-cover" />
               </div>
               <div className="relative z-10">
                  <h3 className="text-4xl font-black mb-4">Let's Talk Spaces.</h3>
                  <p className="text-gray-400 mb-12 font-light text-lg">Book your complimentary on-site inspection today.</p>

                  <div className="space-y-8">
                     <div className="flex items-center gap-6">
                        <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md"><Phone className="w-6 h-6 text-ecoGreen" /></div>
                        <div>
                           <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-1">Direct Line</p>
                           <p className="text-2xl font-bold">0816 455 5450</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-6">
                        <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md"><Mail className="w-6 h-6 text-ecoGreen" /></div>
                        <div className="w-full">
                           <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-1">Email</p>
                           <p className="text-lg md:text-xl font-bold break-all sm:break-normal">ecocleanafrican@outlook.com</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            <div className="lg:w-7/12 bg-[#F8F9FA] p-12 md:p-16">
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-500">First Name</label>
                    <input type="text" className="w-full bg-white border-b-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-ecoGreen transition-colors text-lg" placeholder="John" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black uppercase tracking-widest text-gray-500">Last Name</label>
                    <input type="text" className="w-full bg-white border-b-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-ecoGreen transition-colors text-lg" placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-500">Phone Number</label>
                  <input type="tel" className="w-full bg-white border-b-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-ecoGreen transition-colors text-lg" placeholder="+234 ..." />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-500">Service Required</label>
                  <select className="w-full bg-white border-b-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-ecoGreen transition-colors text-lg cursor-pointer appearance-none">
                    <option>Corporate Office Cleaning</option>
                    <option>Luxury Home Cleaning</option>
                    <option>Post Construction Detail</option>
                    <option>Complete Facility Management</option>
                  </select>
                </div>
                <button type="button" className="w-full bg-[#00386B] hover:bg-ecoGreen text-white font-black text-xl py-5 rounded-2xl transition-all shadow-[0_20px_40px_rgba(0,56,107,0.2)] hover:shadow-[0_20px_40px_rgba(62,160,69,0.3)] hover:-translate-y-1 mt-8 uppercase tracking-widest">
                  Request Free Quote
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* --- MEGA FOOTER --- */}
      <footer className="relative bg-[#050505] pt-32 pb-12 overflow-hidden text-gray-300">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
            <img src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=2058&auto=format&fit=crop" alt="Footer Bg" className="w-full h-full object-cover" />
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
                {/* Facebook */}
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-ecoGreen hover:border-ecoGreen transition-all text-white">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
                </a>
                {/* X (Twitter) */}
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-ecoGreen hover:border-ecoGreen transition-all text-white">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </a>
                {/* Instagram */}
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-ecoGreen hover:border-ecoGreen transition-all text-white">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
                {/* LinkedIn */}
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
            <div className="flex gap-8 text-gray-500 font-medium text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}