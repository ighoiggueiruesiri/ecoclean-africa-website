import React from 'react';
import about1 from "/about1.webp";
import about2 from "/about2.webp";
import gallery1 from "/gallery1.webp";
import gallery2 from "/gallery2.webp";
import gallery3 from "/gallery3.webp";

export default function MarqueeGallery() {
  return (
    <section className="py-12 bg-[#0A0A0A] border-y border-white/5 overflow-hidden">
      <div className="relative flex w-full max-w-[100vw] overflow-hidden">
         <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10" />
         <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10" />
         
         <div className="flex w-max animate-marquee gap-6 px-6">
            {[...Array(2)].map((_, i) => (
              <React.Fragment key={i}>
                <img src={about1} className="h-48 w-80 object-cover rounded-2xl opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer" alt="Clean Space" />
                <img src={about2} className="h-48 w-80 object-cover rounded-2xl opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer" alt="Office Cleaning" />
                <img src={gallery1} className="h-48 w-80 object-cover rounded-2xl opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer" alt="Janitorial" />
                <img src={gallery2} className="h-48 w-80 object-cover rounded-2xl opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer" alt="Corporate" />
                <img src={gallery3} className="h-48 w-80 object-cover rounded-2xl opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer" alt="Post Construction" />
              </React.Fragment>
            ))}
         </div>
      </div>
    </section>
  );
}