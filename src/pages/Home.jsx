import React from 'react';
import Hero from '../components/Hero';
import MarqueeGallery from '../components/MarqueeGallery';
import AboutUs from '../components/AboutUs';
import VideoSkits from '../components/VideoSkits';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import OurWorks from '../components/OurWorks';
import ContactUs from '../components/ContactUs';

export default function Home({ setActiveVideo }) {
  return (
    <main>
      <Hero />
      <MarqueeGallery />
      <AboutUs />
      <VideoSkits setActiveVideo={setActiveVideo} />
      <Services />
      <WhyChooseUs />
      <OurWorks />
      <ContactUs />
    </main>
  );
}