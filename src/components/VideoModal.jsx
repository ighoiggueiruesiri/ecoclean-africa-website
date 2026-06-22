import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function VideoModal({ activeVideo, setActiveVideo }) {
 
  const videoMap = {
    "Main Brand Campaign": "/vid1.mp4",
    "Deep Cleaning A Mansion": "/vid2.mp4",
    "Post-Construction Detail": "/vid3.mp4",
    "Eco-Friendly Products Check": "/vid1.mp4" 
  };

  const videoSrc = videoMap[activeVideo];

  return (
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
            className="absolute top-8 right-8 text-white/50 hover:text-white bg-white/10 p-3 rounded-full transition-all hover:scale-110 z-[110]"
          >
            <X className="w-8 h-8" />
          </button>
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(62,160,69,0.2)] relative"
          >
            {/* Replaced placeholder with HTML5 Video Element */}
            {videoSrc ? (
              <video 
                src={videoSrc}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              >
                <source src={videoSrc} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-500 font-bold uppercase tracking-widest">
                Video file not found.
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}