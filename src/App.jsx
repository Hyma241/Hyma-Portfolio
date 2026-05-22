import { useState } from 'react';
import Navbar from './components/Navbar';
import BackgroundCanvas from './components/BackgroundCanvas';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import MiniAssistant from './components/MiniAssistant';
import ResumeModal from './components/ResumeModal';

// Section Imports
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Certifications from './sections/Certifications';
import Education from './sections/Education';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleContactScroll = () => {
    const contactSec = document.getElementById('contact');
    if (contactSec) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSec.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen text-slate-100 font-sans select-none overflow-x-hidden">
      
      {/* 1. Loading Screen (Exit triggered upon completion) */}
      <LoadingScreen onComplete={() => setIsLoading(false)} />

      {/* Render core components only when loading completes to optimize paint cycles */}
      {!isLoading && (
        <>
          {/* 2. WebGL Canvas Interactive Background Grid */}
          <BackgroundCanvas />

          {/* 3. Custom Tracking Cursor Trail (GSAP) */}
          <CustomCursor />

          {/* 4. Floating Glassmorphic Top Navbar */}
          <Navbar onOpenAssistant={() => setIsAssistantOpen(true)} />

          {/* 5. Main Portfolio Container Grid */}
          <main className="relative w-full z-10 flex flex-col items-center">
            
            {/* Hero Header Fold */}
            <Hero 
              onOpenAssistant={() => setIsAssistantOpen(true)} 
              onOpenResume={() => setIsResumeOpen(true)} 
              onContactClick={handleContactScroll}
            />

            {/* Profile Content Fold */}
            <About />

            {/* Skills Content Fold */}
            <Skills />

            {/* Work Content Fold */}
            <Projects />

            {/* Experience Content Fold */}
            <Experience />

            {/* Certifications Content Fold */}
            <Certifications />

            {/* Education Content Fold */}
            <Education />

            {/* Form & Channels Content Fold */}
            <Contact />
            
          </main>

          {/* 6. Footer section */}
          <Footer />

          {/* 7. Floating AI Console Popup Assistant Modal */}
          <MiniAssistant 
            isOpen={isAssistantOpen} 
            onClose={() => setIsAssistantOpen(false)} 
            onOpenResumeModal={() => {
              setIsAssistantOpen(false);
              setIsResumeOpen(true);
            }}
          />

          {/* 8. Digital PDF printable Resume Sheet Preview Modal */}
          <ResumeModal 
            isOpen={isResumeOpen} 
            onClose={() => setIsResumeOpen(false)} 
          />
        </>
      )}
    </div>
  );
}
