import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Code2, Download, Send } from 'lucide-react';
import ThreeDHeroCanvas from '../components/ThreeDHeroCanvas';

const TYPING_WORDS = [
  'Full Stack Developer',
  'AI/ML Enthusiast',
  'Problem Solver',
  'CSE Student'
];

export default function Hero({ onOpenAssistant, onOpenResume, onContactClick }) {
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const word = TYPING_WORDS[currentWordIdx];
    const typingSpeed = isDeleting ? 30 : 70;

    const handleTyping = () => {
      if (!isDeleting) {
        // Add character
        setCurrentText(word.substring(0, currentText.length + 1));
        if (currentText === word) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        // Remove character
        setCurrentText(word.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentWordIdx((prev) => (prev + 1) % TYPING_WORDS.length);
          return;
        }
      }
      timer = setTimeout(handleTyping, typingSpeed);
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIdx]);

  const stats = [
    { value: '8.6', label: 'B.Tech CGPA' },
    { value: '02', label: 'Internships Done' },
    { value: '03', label: 'Core Projects' },
    { value: '08', label: 'Certifications' }
  ];

  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center pt-24 pb-16 overflow-hidden max-w-7xl mx-auto px-4 md:px-8 z-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
        {/* Left Info Column */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col space-y-6 text-left"
        >
          {/* Welcome Tag */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyber-neonCyan/5 border border-cyber-neonCyan/20 w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-cyber-neonCyan animate-ping"></span>
            <span className="text-[10px] font-cyber tracking-[0.2em] text-cyber-neonCyan uppercase font-semibold">
              Recruiter Portal Welcome
            </span>
          </div>

          {/* Greeting Typography */}
          <div className="space-y-2">
            <h3 className="text-sm md:text-base font-space text-slate-400 tracking-wider">
              Hello World, I'm
            </h3>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-cyber tracking-tight leading-none">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-100 via-slate-200 to-slate-400">
                Hyma Sri Kaumudhi
              </span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyber-neonCyan via-cyber-neonBlue to-cyber-neonPurple glow-text-cyan">
                Duggirala
              </span>
            </h1>
          </div>

          {/* Typing Loop */}
          <div className="h-8 flex items-center">
            <p className="text-lg md:text-xl font-space font-medium text-slate-300">
              Creative{' '}
              <span className="text-cyber-neonCyan border-r-2 border-cyber-neonCyan pr-1 animate-pulse">
                {currentText}
              </span>
            </p>
          </div>

          {/* Quick Intro Pitch */}
          <p className="text-sm md:text-base text-slate-400 max-w-xl font-sans leading-relaxed">
            Final-year Computer Science Engineering student engineering responsive, scalable, and impact-driven applications. Clean code practitioner, AI/ML enthusiast, and cloud explorer.
          </p>

          {/* Call To Actions */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => {
                const el = document.getElementById('projects');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3 text-xs font-cyber font-bold tracking-widest uppercase bg-gradient-to-r from-cyber-neonCyan to-cyber-neonBlue text-cyber-dark hover:shadow-neon-cyan rounded-lg hover:scale-[1.03] transition-all duration-300 flex items-center space-x-2 interactive-hover"
            >
              <Code2 className="w-4 h-4" />
              <span>View Projects</span>
            </button>
            
            <button
              onClick={onOpenResume}
              className="px-6 py-3 text-xs font-cyber font-bold tracking-widest uppercase border border-cyber-neonPurple/50 text-slate-200 hover:text-white bg-cyber-neonPurple/10 hover:bg-cyber-neonPurple/20 hover:border-cyber-neonPurple rounded-lg hover:scale-[1.03] hover:shadow-neon-purple transition-all duration-300 flex items-center space-x-2 interactive-hover"
            >
              <Download className="w-4 h-4" />
              <span>Resume</span>
            </button>

            <button
              onClick={onContactClick}
              className="px-6 py-3 text-xs font-cyber font-bold tracking-widest uppercase border border-slate-700 text-slate-300 hover:text-white bg-slate-900/40 hover:bg-slate-900/60 rounded-lg hover:scale-[1.03] transition-all duration-300 flex items-center space-x-2 interactive-hover"
            >
              <Send className="w-4 h-4" />
              <span>Contact</span>
            </button>
          </div>

          {/* Interactive Statistics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-slate-900">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col space-y-1 group">
                <span className="text-2xl md:text-3xl font-cyber font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-100 to-slate-400 group-hover:from-cyber-neonCyan group-hover:to-cyber-neonPurple transition-all duration-300">
                  {stat.value}
                </span>
                <span className="text-[10px] uppercase font-cyber tracking-widest text-slate-500 group-hover:text-slate-400 transition-colors duration-300">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right 3D Visualizer Column */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15, cubicBezier: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 w-full flex justify-center items-center relative"
        >
          <ThreeDHeroCanvas />
        </motion.div>
      </div>

      {/* Down arrow anchor */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce flex flex-col items-center opacity-40 hover:opacity-100 transition-opacity">
        <span className="text-[9px] font-cyber tracking-[0.3em] text-slate-500 uppercase mb-1">
          Scroll Down
        </span>
        <ArrowDown className="w-4 h-4 text-cyber-neonCyan" />
      </div>
    </section>
  );
}
