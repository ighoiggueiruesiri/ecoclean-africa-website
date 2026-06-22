import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import VideoModal from './components/VideoModal';
import Home from './pages/Home';

export default function App() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <div className="font-sans text-gray-800 bg-[#0A0A0A] overflow-x-hidden selection:bg-ecoGreen selection:text-white">
      <FloatingWhatsApp />
      
      <VideoModal 
        activeVideo={activeVideo} 
        setActiveVideo={setActiveVideo} 
      />
      
      <Navbar />
      <Home setActiveVideo={setActiveVideo} />
      <Footer />
    </div>
  );
}

