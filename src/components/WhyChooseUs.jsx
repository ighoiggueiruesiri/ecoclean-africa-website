import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Clock, Leaf, ClipboardCheck, Phone } from 'lucide-react';

/*
 * Brand new section — no images, no overflow-hidden + scale issues.
 * Pure CSS + framer-motion opacity/translateY only. Zero GPU artifacts.
 */

const reasons = [
  {
    icon: ShieldCheck,
    number: "01",
    title: "Hotel-Grade Trained Staff",
    body: "Every operative undergoes background checks, uniform training, and is supervised on every deployment. We don't send strangers — we send professionals.",
    accent: "#3EA045",   // ecoGreen
    bg: "from-[#3EA045]/10 to-[#3EA045]/5",
    border: "border-[#3EA045]/20",
  },
  {
    icon: Clock,
    number: "02",
    title: "Zero-Failure Punctuality",
    body: "We arrive exactly when we say. No Lagos traffic excuses. Our 98% on-time record across 500+ clients is the reputation we protect above all else.",
    accent: "#D99B29",   // ecoGold
    bg: "from-[#D99B29]/10 to-[#D99B29]/5",
    border: "border-[#D99B29]/20",
  },
  {
    icon: Leaf,
    number: "03",
    title: "100% Non-Toxic Chemistry",
    body: "All agents are hospital-grade, biodegradable, and NAFDAC-compliant. Safe for your children, your pets, your lungs — and the Lagos environment.",
    accent: "#00386B",   // ecoBlue
    bg: "from-[#00386B]/10 to-[#00386B]/5",
    border: "border-[#00386B]/20",
  },
  {
    icon: ClipboardCheck,
    number: "04",
    title: "47-Point QA Audit",
    body: "A senior supervisor inspects every job against our proprietary 47-point checklist before we sign off. Consistent quality isn't luck — it's a system.",
    accent: "#3EA045",
    bg: "from-[#3EA045]/10 to-[#3EA045]/5",
    border: "border-[#3EA045]/20",
  },
];

const stats = [
  { value: "500+",  label: "Spaces Serviced" },
  { value: "10+",   label: "Years in Lagos" },
  { value: "98%",   label: "Client Retention" },
  { value: "100%",  label: "Eco-Safe Agents" },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 md:py-32 bg-[#0A0A0A] text-white relative overflow-hidden">

      {/* ── Decorative watermark ── */}
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <span className="text-white/[0.022] text-[28vw] font-black leading-none tracking-tighter whitespace-nowrap">
          TRUST
        </span>
      </div>

      {/* ── Thin top accent line ── */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ecoGreen/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        {/* ── Section header ── */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="text-ecoGold font-black tracking-[0.2em] uppercase text-xs mb-4 block"
          >
            The EcoClean Difference
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6"
          >
            Why 500+ Clients
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ecoGreen to-emerald-300">
              Choose Us.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-lg font-light leading-relaxed"
          >
            In a city that never slows down, your space deserves a cleaning company that never cuts corners.
            Here's what sets EcoClean African apart from every other option in Lagos.
          </motion.p>
        </div>

        {/* ── Pull quote ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}
          className="border-l-4 border-ecoGreen pl-6 mb-16 md:mb-20 max-w-2xl mx-auto text-center md:text-left md:mx-0"
        >
          <p className="text-2xl md:text-3xl font-light text-white/80 italic leading-relaxed">
            "Not just another cleaning company — a commitment to excellence that shows in every corner."
          </p>
        </motion.div>

        {/* ── Reasons grid ── */}
        <div className="grid md:grid-cols-2 gap-5 md:gap-6 mb-16 md:mb-24">
          {reasons.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              style={{ willChange: 'opacity' }}
              className={`group relative bg-gradient-to-br ${r.bg} border ${r.border} rounded-[2rem] p-8 md:p-10 hover:border-opacity-60 transition-all duration-500 cursor-default overflow-hidden`}
            >
              {/* Ghost number */}
              <span
                aria-hidden
                className="absolute top-4 right-6 text-[6rem] font-black leading-none text-white/[0.04] select-none pointer-events-none transition-colors duration-500 group-hover:text-white/[0.08]"
              >
                {r.number}
              </span>

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:-translate-y-1"
                style={{ backgroundColor: `${r.accent}22`, border: `1px solid ${r.accent}40` }}
              >
                <r.icon className="w-7 h-7" style={{ color: r.accent }} />
              </div>

              {/* Content */}
              <h3 className="text-2xl md:text-3xl font-black text-white mb-4 leading-tight">
                {r.title}
              </h3>
              <p className="text-gray-400 text-base leading-relaxed">
                {r.body}
              </p>

              {/* Bottom accent rule — draws on hover */}
              <div
                className="absolute bottom-0 left-8 right-8 h-[2px] rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-600 origin-left"
                style={{ backgroundColor: r.accent }}
              />
            </motion.div>
          ))}
        </div>

        {/* ── Stats bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/8 rounded-[2rem] overflow-hidden mb-14"
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className="bg-[#0A0A0A] px-6 py-10 text-center group hover:bg-white/[0.03] transition-colors"
            >
              <div
                className="text-4xl md:text-5xl font-black mb-2 text-transparent bg-clip-text"
                style={{ backgroundImage: 'linear-gradient(135deg, #3EA045, #6ee77a)' }}
              >
                {s.value}
              </div>
              <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* ── CTA strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white/[0.04] border border-white/10 rounded-[2rem] px-8 md:px-12 py-8"
        >
          <div>
            <h4 className="text-2xl md:text-3xl font-black text-white mb-1">
              Ready to experience the difference?
            </h4>
            <p className="text-gray-400 text-sm">Free site assessment. No obligation. Just results.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <a
              href="https://wa.me/2348164555450"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-ecoGreen text-white px-7 py-4 rounded-full font-black text-sm whitespace-nowrap hover:bg-emerald-500 transition-colors shadow-[0_0_24px_rgba(62,160,69,0.3)]"
            >
              WhatsApp Us Now
            </a>
            <a
              href="tel:+2347010368968"
              className="flex items-center gap-2 border border-white/15 text-white px-7 py-4 rounded-full font-black text-sm whitespace-nowrap hover:border-white/30 transition-colors"
            >
              <Phone className="w-4 h-4" />
              0701 036 8968
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
