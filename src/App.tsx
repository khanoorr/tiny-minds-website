import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useLenis } from './hooks/useLenis';
import { Loader } from './components/Loader/Loader';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { Programs } from './components/Programs/Programs';
import { LearningApproach } from './components/LearningApproach/LearningApproach';
import { Activities } from './components/Activities/Activities';
import { Campus } from './components/Campus/Campus';
import { Gallery } from './components/Gallery/Gallery';
import { VideoSection } from './components/VideoSection/VideoSection';
import { WhyChooseUs } from './components/WhyChooseUs/WhyChooseUs';
import { Testimonials } from './components/Testimonials/Testimonials';
import { Events } from './components/Events/Events';
import { Admissions } from './components/Admissions/Admissions';
import { EnquiryForm } from './components/EnquiryForm/EnquiryForm';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import { WhatsAppButton } from './components/WhatsAppButton/WhatsAppButton';
import { MobileBottomBar } from './components/MobileBottomBar/MobileBottomBar';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  useLenis();

  const handleLoadComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <Loader onComplete={handleLoadComplete} />}
      </AnimatePresence>

      {!isLoading && (
        <>
          <Navbar />

          <main>
            <Hero />
            <About />
            <Programs />
            <LearningApproach />
            <Activities />
            <Campus />
            <Gallery />
            <VideoSection />
            <WhyChooseUs />
            <Testimonials />
            <Events />
            <Admissions />
            <EnquiryForm />
            <Contact />
          </main>

          <Footer />

          {/* Floating WhatsApp - desktop only */}
          <WhatsAppButton variant="floating" location="floating" />

          {/* Mobile sticky bottom bar */}
          <MobileBottomBar />
        </>
      )}
    </>
  );
}

export default App;
