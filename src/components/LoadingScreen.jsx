import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [logText, setLogText] = useState('INITIALIZING SYSTEM CONFIG...');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Lock scrolling during load
    document.body.style.overflow = 'hidden';

    const logs = [
      'INITIALIZING SYSTEM CONFIG...',
      'BOOTSTRAPING REACT CORE...',
      'LOADING 3D RENDER ENGINE...',
      'OPTIMIZING GRAPHICS BUFFER...',
      'ESTABLISHING RECRUITER CONNECT...',
      'COMPILING HYMA_PORTFOLIO_v2.0.7...',
      'ACCESS GRANTED. ENJOY YOUR VISIT!'
    ];

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 8) + 3;
        
        // Update logs based on progress thresholds
        const logIndex = Math.min(Math.floor(next / (100 / logs.length)), logs.length - 1);
        setLogText(logs[logIndex]);

        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(() => {
              document.body.style.overflow = 'unset';
              if (onComplete) onComplete();
            }, 600); // Wait for fade-out anim
          }, 400);
          return 100;
        }
        return next;
      });
    }, 45);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = 'unset';
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -window.innerHeight }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[99999] bg-[#030014] flex flex-col items-center justify-center p-4"
        >
          {/* Cyberpunk ambient overlay */}
          <div className="absolute inset-0 cyber-grid opacity-[0.05]"></div>
          <div className="absolute w-[300px] h-[300px] rounded-full bg-cyber-neonCyan/10 blur-[80px] top-1/4 left-1/4"></div>
          <div className="absolute w-[300px] h-[300px] rounded-full bg-cyber-neonPurple/10 blur-[80px] bottom-1/4 right-1/4"></div>

          <div className="w-full max-w-md flex flex-col space-y-6 z-10 font-space">
            {/* Logo / Badge */}
            <div className="flex justify-between items-center text-xs tracking-[0.2em] font-cyber text-cyber-neonCyan">
              <span>SYSTEM: ONLINE</span>
              <span className="animate-pulse">●</span>
            </div>

            {/* Glowing Main Text */}
            <div className="text-center relative">
              <h2 className="text-2xl font-bold font-cyber tracking-widest text-slate-100 uppercase">
                HYMA SRI KAUMUDHI DUGGIRALA
              </h2>
              <p className="text-[10px] tracking-[0.4em] font-cyber text-cyber-neonPurple uppercase mt-1">
                PORTFOLIO TERMINAL
              </p>
            </div>

            {/* Progress Display */}
            <div className="flex items-end justify-between font-cyber">
              <span className="text-[11px] text-cyber-neonCyan tracking-wider uppercase font-semibold">
                {logText}
              </span>
              <span className="text-3xl font-bold text-cyber-neonCyan glow-text-cyan">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>

            {/* Progress Bar Container */}
            <div className="h-1.5 w-full bg-slate-900 border border-slate-800 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-cyber-neonCyan via-cyber-neonBlue to-cyber-neonPurple rounded-full shadow-[0_0_10px_#00f0ff]"
                style={{ width: `${progress}%` }}
              ></motion.div>
            </div>

            {/* Micro Details */}
            <div className="flex justify-between text-[9px] text-slate-500 tracking-widest uppercase font-cyber pt-2 border-t border-slate-900">
              <span>ENG_UNIT: CSE_B.TECH</span>
              <span>YEAR: 2023 - 2027</span>
              <span>v2.0.7</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
