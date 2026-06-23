import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import WhyChooseUs from './components/WhyChooseUs';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import InteractiveDemoModal from './components/InteractiveDemoModal';

function App() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  const openDemo = () => {
    setIsDemoOpen(true);
    document.body.style.overflow = 'hidden'; // Prevent body scroll when modal is open
  };

  const closeDemo = () => {
    setIsDemoOpen(false);
    document.body.style.overflow = 'auto'; // Restore scroll
  };

  return (
    <>
      <Navbar onOpenDemo={openDemo} />
      
      <main>
        <Hero onOpenDemo={openDemo} />
        <About />
        <Features onOpenDemo={openDemo} />
        <WhyChooseUs onOpenDemo={openDemo} />
        <CTA onOpenDemo={openDemo} />
        <Contact />
      </main>

      <Footer />

      <InteractiveDemoModal isOpen={isDemoOpen} onClose={closeDemo} />
    </>
  );
}

export default App;
