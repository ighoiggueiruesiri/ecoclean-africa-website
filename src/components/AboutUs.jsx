import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { stagger, fadeUp, scaleIn } from '../utils/animations';
import office from "/office.jpeg";
import about2 from "/about2.webp";

export default function AboutUs() {
  return (
    <section id="about-us" className="py-32 bg-white relative rounded-t-[3rem] -mt-8 z-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger}>
            <motion.span variants={fadeUp} className="text-ecoGreen font-black tracking-[0.2em] uppercase text-sm mb-4 block">The Eco Clean Standard</motion.span>
            <motion.h2 variants={fadeUp} className="text-5xl md:text-7xl font-black text-[#00386B] mb-8 leading-[1.1] tracking-tight">
              We Don't Just Clean.<br/>We <span className="italic font-light">Elevate.</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-xl text-gray-600 mb-10 leading-relaxed font-light">
              EcoClean African is a professional cleaning and facility management company based in Lagos, Nigeria. We provide reliable, consistent, and high-quality cleaning services tailored to meet the needs of homes, offices, and corporate clients.

              With trained staff, proper supervision, and strong management oversight, we ensure clean, safe, and hygienic environments for every client we serve.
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
                <img src={office} alt="Premium Service" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
             </motion.div>
             <motion.div variants={scaleIn} className="col-span-1 row-span-1 rounded-[2rem] overflow-hidden relative group">
                <img src={about2} alt="Office Sanitization" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
             </motion.div>
             <motion.div variants={scaleIn} className="col-span-1 row-span-1 rounded-[2rem] overflow-hidden relative group bg-ecoBlue flex flex-col items-center justify-center text-center p-6 shadow-inner">
                <span className="text-6xl font-black text-white mb-2">10+</span>
                <span className="text-ecoGold font-bold uppercase tracking-widest text-sm">Years of Excellence</span>
             </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}