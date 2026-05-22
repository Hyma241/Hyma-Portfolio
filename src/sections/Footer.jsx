import { ChevronUp, Cpu } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="w-full border-t border-slate-900 bg-cyber-dark/60 backdrop-blur-md py-8 mt-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-cyber-neonCyan to-cyber-neonPurple flex items-center justify-center">
            <Cpu className="w-3.5 h-3.5 text-cyber-dark font-bold" />
          </div>
          <span className="font-cyber font-bold tracking-widest text-xs text-slate-300">
            HSD.CORE // 2026
          </span>
        </div>

        {/* copyright and credentials */}
        <p className="text-[10px] font-cyber text-slate-500 uppercase tracking-widest">
          Designed and engineered by Hyma Sri Kaumudhi Duggirala.
        </p>

        {/* Scroll-to-Top Button */}
        <button
          onClick={handleScrollToTop}
          className="p-2 border border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-cyber-neonCyan hover:border-cyber-neonCyan rounded-lg transition-all duration-300 group hover:shadow-neon-cyan interactive-hover"
          title="Scroll to Top"
        >
          <ChevronUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform duration-300" />
        </button>
        
      </div>
    </footer>
  );
}
