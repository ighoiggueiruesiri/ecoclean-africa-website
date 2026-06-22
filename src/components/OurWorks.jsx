import React from 'react';
import { motion } from 'framer-motion';
import work1 from "/work1.webp";
import work2 from "/work2.webp";
import work3 from "/work3.webp";
import work4 from "/work4.webp";
import about1 from "/about1.webp";
import gallery1 from "/gallery1.webp";

/*
 * Same GPU fix as Services.jsx:
 *  - NO overflow-hidden on any container holding an <img>
 *  - border-radius lives on the <img> AND its sibling overlay divs directly
 *  - NO scale() on images — use brightness() filter instead (safe compositing)
 *  - grayscale() is also a filter, composited the same way — safe
 *  - Only opacity + translateY in JS animations
 */

const works = [
  { img: work4,    title: "Chevron Estate",  sub: "Residential",  span: "lg:col-span-2 lg:row-span-2" },
  { img: work3,    title: "Lekki Phase 1",   sub: "Commercial",   span: "lg:col-span-1 lg:row-span-1" },
  { img: work2,    title: "Corporate HQ",    sub: "Office",       span: "lg:col-span-1 lg:row-span-2" },
  { img: work1,    title: "Tech Hub",        sub: "Commercial",   span: "lg:col-span-1 lg:row-span-1" },
  { img: gallery1, title: "New Build Villa", sub: "Residential",  span: "lg:col-span-2 lg:row-span-1" },
  { img: about1,   title: "Medical Center",  sub: "Healthcare",   span: "lg:col-span-2 lg:row-span-1" },
];

export default function OurWorks() {
  return (
    <section id="our-works" className="py-24 md:py-32 bg-[#0A0A0A] text-white">
      <div className="max-w-[100rem] mx-auto px-6 lg:px-8">

        {/* ── Section header ── */}
        <div className="text-center max-w-4xl mx-auto mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="text-ecoGold font-black tracking-[0.2em] uppercase text-xs mb-4 block"
          >
            Visual Proof
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-8xl font-black mb-6 tracking-tighter"
          >
            The Polish.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-lg md:text-xl font-light"
          >
            Our portfolio across the most demanding properties.
          </motion.p>
        </div>

        {/* ── Bento grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[280px] md:auto-rows-[300px]">
          {works.map((work, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              style={{ willChange: 'opacity' }}
              /*
               * KEY: relative but NOT overflow-hidden.
               * Clipping is handled by matching border-radius on every child.
               */
              className={`group relative cursor-pointer ${work.span}`}
            >
              {/* Image — rounded on the element itself */}
              <img
                src={work.img}
                alt={work.title}
                loading="lazy"
                decoding="async"
                /*
                 * grayscale + brightness via filter — safe, never causes black patches.
                 * Transition only on filter, no transform/scale at all.
                 */
                className="
                  absolute inset-0 w-full h-full object-cover
                  rounded-[2rem]
                  grayscale-[40%] brightness-90
                  group-hover:grayscale-0 group-hover:brightness-110
                  transition-[filter] duration-700 ease-out
                "
              />

              {/* Gradient overlay — sibling with matching border-radius */}
              <div
                className="
                  absolute inset-0 rounded-[2rem]
                  bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/10 to-transparent
                  group-hover:from-[#0A0A0A]/75
                  transition-opacity duration-500
                "
              />

              {/* Content — translateY only (safe inside non-clipped parent) */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <p className="text-ecoGold text-xs font-black tracking-[0.15em] uppercase mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                  {work.sub}
                </p>
                <h3 className="text-2xl md:text-3xl font-black text-white mb-3">
                  {work.title}
                </h3>
                {/* Accent rule — scaleX is safe here (it's on a standalone element, not inside overflow-hidden) */}
                <div className="w-10 h-[3px] bg-ecoGreen rounded-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}