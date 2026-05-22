import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, Cpu } from 'lucide-react';

const navLinks = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Experience', id: 'experience' },
  { name: 'Certifications', id: 'certifications' },
  { name: 'Education', id: 'education' },
  { name: 'Contact', id: 'contact' },
];

export default function Navbar({ onOpenAssistant }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Scrolled state for navbar backdrop change
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Scroll progress percentage calculation
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      // Scroll Spy: Determine active section
      let currentSection = 'home';
      for (const link of navLinks) {
        const element = document.getElementById(link.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          // If section top is near the top of viewport
          if (rect.top <= 160 && rect.bottom >= 160) {
            currentSection = link.id;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Offset for navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-[3px] bg-slate-950 z-[999]">
        <div
          className="h-full bg-gradient-to-r from-cyber-neonCyan via-cyber-neonBlue to-cyber-neonPurple transition-all duration-75 shadow-[0_0_8px_#00f0ff]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-[3px] left-0 w-full z-[998] transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-cyber-dark/85 backdrop-blur-md border-b border-cyber-border/70 shadow-lg'
            : 'py-5 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo with futuristic badge */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyber-neonCyan to-cyber-neonPurple flex items-center justify-center shadow-[0_0_10px_rgba(0,240,255,0.3)] group-hover:shadow-[0_0_15px_#00f0ff] transition-all duration-300">
              <Cpu className="w-4 h-4 text-cyber-dark font-bold" />
            </div>
            <span className="font-cyber font-bold tracking-widest text-sm bg-clip-text text-transparent bg-gradient-to-r from-slate-100 to-slate-300 group-hover:from-cyber-neonCyan group-hover:to-cyber-neonPurple transition-all duration-300">
              HSD.CORE
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1 bg-slate-950/40 p-1.5 rounded-full border border-cyber-border/50 backdrop-blur-md">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-cyber tracking-wider uppercase transition-all duration-300 ${
                  activeSection === link.id
                    ? 'text-cyber-neonCyan font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-cyber-neonCyan/10 rounded-full border border-cyber-neonCyan/30 shadow-[0_0_10px_rgba(0,240,255,0.15)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </button>
            ))}
          </div>

          {/* Right Section Actions: Terminal Assistant Toggle + Menu Toggle */}
          <div className="flex items-center space-x-3">
            {/* Command Palette Trigger */}
            <button
              onClick={onOpenAssistant}
              className="px-3.5 py-1.5 text-xs font-cyber tracking-wider uppercase font-semibold text-cyber-neonCyan hover:text-cyber-dark bg-cyber-neonCyan/10 border border-cyber-neonCyan/40 rounded-lg hover:bg-cyber-neonCyan transition-all duration-300 flex items-center space-x-1.5 shadow-[0_0_10px_rgba(0,240,255,0.1)] hover:shadow-neon-cyan interactive-hover"
              title="Open AI Command Terminal"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">TERMINAL</span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-900 border border-cyber-border transition-colors duration-300"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[55px] left-0 w-full z-[997] bg-cyber-dark/95 border-b border-cyber-border backdrop-blur-lg lg:hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-4 max-h-[85vh] overflow-y-auto">
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => handleNavClick(link.id)}
                  className={`py-2 text-left font-cyber tracking-widest text-sm uppercase flex items-center justify-between border-b border-slate-900/60 pb-2 ${
                    activeSection === link.id
                      ? 'text-cyber-neonCyan font-bold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span>{link.name}</span>
                  {activeSection === link.id && (
                    <span className="w-1.5 h-1.5 rounded-full bg-cyber-neonCyan shadow-[0_0_8px_#00f0ff]"></span>
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
