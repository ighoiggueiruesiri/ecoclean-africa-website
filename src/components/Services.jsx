import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Home, HardHat, Settings, Droplets, Leaf, ArrowUpRight } from 'lucide-react';
import { fadeUp } from '../utils/animations';
import service1 from "/service1.webp";
import service2 from "/service2.webp";
import service3 from "/service3.webp";
import service4 from "/service4.webp";
import service5 from "/service5.webp";
import service6 from "/service6.webp";

/* GPU-safe: no overflow-hidden + scale on images (see comments in prior fix) */

const services = [
  {
    icon: Building2,
    title: "Corporate Spaces",
    desc: "Executive-grade daily and scheduled cleaning for boardrooms, open-plan offices, reception areas, and high-traffic commercial zones across Lagos.",
    img: service2,
    accent: "#3EA045",
    tag: "Office Cleaning",
  },
  {
    icon: Home,
    title: "Luxury Residences",
    desc: "White-glove deep cleaning for premium apartments, private homes, and gated estates. We treat your home with the same care you do.",
    img: service6,
    accent: "#D99B29",
    tag: "Residential",
  },
  {
    icon: HardHat,
    title: "Post-Construction",
    desc: "Intensive dust extraction, debris removal, and surface detailing to reveal the true finish of your new build or renovation project.",
    img: service3,
    accent: "#00386B",
    tag: "Construction",
  },
  {
    icon: Settings,
    title: "Facility Management",
    desc: "End-to-end, 24/7 facility management for offices, estates, hospitals, and schools. We keep your complex running — spotlessly.",
    img: service1,
    accent: "#3EA045",
    tag: "Facility Mgmt",
  },
  {
    icon: Droplets,
    title: "Janitorial Contracts",
    desc: "Trained, uniformed janitorial staff deployed on daily or shift-based schedules. Reliable coverage for seamless day-to-day operations.",
    img: service4,
    accent: "#D99B29",
    tag: "Janitorial",
  },
  {
    icon: Leaf,
    title: "Eco-Specialized Cleaning",
    desc: "Hospital-grade biodegradable agents for targeted sanitization and fumigation. 100% NAFDAC-compliant — safe for people, pets, and planet.",
    img: service5,
    accent: "#00386B",
    tag: "Eco-Safe",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-[#F8F9FA] relative rounded-b-[3rem] z-20">

      {/* Decorative watermark */}
      <div
        aria-hidden
        className="absolute top-0 right-0 text-[#00386B]/[0.03] text-[22vw] font-black leading-none select-none pointer-events-none overflow-hidden"
      >
        CLEAN
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">

        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24">
          <div className="max-w-xl">
            <motion.span
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeUp}
              className="text-ecoGreen font-black tracking-[0.2em] uppercase text-xs mb-4 block"
            >
              Our Expertise
            </motion.span>
            <motion.h2
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeUp}
              className="text-5xl md:text-7xl font-black text-ecoBlue tracking-tight leading-none"
            >
              Bespoke<br />
              <span className="text-[#0A0A0A]">Solutions.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-500 text-lg max-w-sm md:text-right md:pb-2"
          >
            From a single executive office to a 300-unit estate — we scale to your demand without dropping our standard.
          </motion.p>
        </div>

        {/* Cards grid — GPU safe architecture */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
              style={{ willChange: 'opacity' }}
              className="group cursor-pointer"
            >
              <div className="relative h-[400px] md:h-[440px]">

                {/* Image — radius directly on element, NO overflow-hidden parent */}
                <img
                  src={service.img}
                  alt={service.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover rounded-[2rem] transition-[filter] duration-700 group-hover:brightness-110"
                />

                {/* Gradient overlay — sibling with matching radius */}
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-t from-[#050505]/92 via-[#050505]/25 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

                {/* Tag pill */}
                <div className="absolute top-5 left-5">
                  <span
                    className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full"
                    style={{ backgroundColor: `${service.accent}22`, color: service.accent, border: `1px solid ${service.accent}40` }}
                  >
                    {service.tag}
                  </span>
                </div>

                {/* Ghost index number */}
                <span
                  aria-hidden
                  className="absolute top-5 right-6 text-[5.5rem] font-black leading-none text-white/[0.07] select-none pointer-events-none transition-colors duration-500 group-hover:text-white/[0.13]"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                {/* Bottom content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:-translate-y-1"
                    style={{ backgroundColor: service.accent }}
                  >
                    <service.icon className="w-5 h-5 text-white" />
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-2xl font-black text-white leading-tight">
                      {service.title}
                    </h3>
                    <ArrowUpRight
                      className="w-5 h-5 text-white/35 mt-1 flex-shrink-0 transition-all duration-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>

                  <div
                    className="h-[2px] w-0 group-hover:w-10 mt-3 mb-3 rounded-full transition-all duration-500"
                    style={{ backgroundColor: service.accent }}
                  />

                  <p className="text-gray-400 text-sm leading-relaxed overflow-hidden max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100 transition-all duration-500 ease-out">
                    {service.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}