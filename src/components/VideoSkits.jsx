import React from 'react';
import { motion } from 'framer-motion';
import { Clapperboard, Play } from 'lucide-react';
import { fadeUp } from '../utils/animations';
import gallery3 from "/gallery3.webp";
import about1 from "/about1.webp";
import gallery1 from "/gallery1.webp";
import service5 from "/service5.webp";

export default function VideoSkits({ setActiveVideo }) {
  return (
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
             <img src={gallery3} alt="Main Campaign Video" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-40 transition-all duration-1000" />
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
                { title: "Deep Cleaning A Mansion", tag: "Before & After", img: about1 },
                { title: "Post-Construction Detail", tag: "Process Skit", img: gallery1 },
                { title: "Eco-Friendly Products Check", tag: "Behind The Scenes", img: service5 }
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
  );
}