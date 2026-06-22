import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Play, Building2, ShieldCheck, MapPin } from 'lucide-react';
import { stagger, fadeUp } from '../utils/animations';
import hero from "/hero.webp";

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  return (
    <section id="home" className="relative h-screen min-h-[900px] flex items-center justify-center overflow-hidden">

      {/* Parallax background — y only, no scale (avoids mid-scroll GPU black patches) */}
      <motion.div style={{ y: heroY }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/65 to-black/20 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent z-10" />
        <img
          src={hero}
          alt="Pristine cleaned space by EcoClean African"
          className="w-full h-full object-cover"
          fetchpriority="high"
          decoding="async"
        />
      </motion.div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 w-full mt-16">
        <div className="grid lg:grid-cols-12 gap-12 items-center">

          {/* ── Main headline block ── */}
          <motion.div
            variants={stagger} initial="hidden" animate="visible"
            className="lg:col-span-8"
          >
            {/* Badge */}
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
              <span className="bg-ecoGreen/15 border border-ecoGreen/30 text-ecoGold px-5 py-2 rounded-full text-xs font-black tracking-[0.2em] uppercase flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-ecoGold" />
                Lagos's Premier Eco-Cleaning Company
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="text-6xl md:text-8xl lg:text-[7.5rem] font-black text-white leading-[0.88] mb-8 tracking-tighter"
            >
              Immaculate.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-ecoGreen via-emerald-300 to-ecoGreen">
                Sustainable.
              </span><br />
              Yours.
            </motion.h1>

            {/* Sub-headline — real business context */}
            <motion.p
              variants={fadeUp}
              className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl leading-relaxed font-light"
            >
              Lagos's most trusted cleaning and facility management company.
              Hotel-grade results for premium homes, corporate offices, estates, and commercial spaces — backed by 10+ years of unbroken excellence.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/2348164555450"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-ecoGreen text-white px-8 py-5 rounded-full font-black text-base transition-all flex items-center justify-center gap-3 group hover:bg-emerald-500 shadow-[0_0_30px_rgba(62,160,69,0.35)]"
              >
                Chat with us
              </a>
              <a
                href="#videos"
                className="border border-white/20 text-white px-8 py-5 rounded-full font-black text-base transition-all flex items-center justify-center gap-3 group hover:border-white/40 hover:bg-white/5"
              >
                <Play className="w-4 h-4 fill-white" />
                Watch Us Work
              </a>
            </motion.div>
          </motion.div>

          {/* ── Floating stat cards (desktop only) ── */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
            className="hidden lg:flex lg:col-span-4 flex-col justify-center gap-5"
          >
            {/* Stat card 1 */}
            <div className="bg-white/6 backdrop-blur-2xl border border-white/10 p-7 rounded-[1.75rem] shadow-2xl translate-x-10 hover:-translate-x-1 transition-transform duration-700">
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-ecoGold/20 p-3.5 rounded-2xl">
                  <Building2 className="text-ecoGold w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-white font-black text-2xl leading-none">500+</h4>
                  <p className="text-gray-400 text-xs mt-0.5 uppercase tracking-wider font-semibold">Spaces Serviced</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                From Lekki to Victoria Island — Lagos's most demanding addresses trust us.
              </p>
            </div>

            {/* Stat card 2 */}
            <div className="bg-gradient-to-br from-ecoGreen to-emerald-800 p-7 rounded-[1.75rem] shadow-[0_20px_50px_rgba(62,160,69,0.25)] -translate-x-6 hover:translate-x-1 transition-transform duration-700">
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-white/20 p-3.5 rounded-2xl">
                  <ShieldCheck className="text-white w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-white font-black text-2xl leading-none">100%</h4>
                  <p className="text-emerald-200 text-xs mt-0.5 uppercase tracking-wider font-semibold">Non-Toxic Agents</p>
                </div>
              </div>
              <p className="text-emerald-100 text-sm leading-relaxed">
                Hospital-grade biodegradable chemistry — safe for children, pets, and planet.
              </p>
            </div>

            {/* Contact strip */}
            <div className="bg-white/4 border border-white/8 rounded-2xl px-5 py-4 translate-x-10 hover:translate-x-0 transition-transform duration-700">
              <p className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-2">Call us</p>
              <a href="tel:+2347010368968" className="text-white font-black text-lg hover:text-ecoGold transition-colors block">
                0701 036 8968
              </a>
            </div>
          </motion.div>

        </div>
      </div>

    </section>
  );
}