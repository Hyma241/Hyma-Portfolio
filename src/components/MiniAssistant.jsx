import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Terminal, CornerDownLeft, Sparkles } from 'lucide-react';

const PRESETS = [
  { label: 'Summary', cmd: '/about' },
  { label: 'Key Skills', cmd: '/skills' },
  { label: 'Internships', cmd: '/experience' },
  { label: 'Get Projects', cmd: '/projects' },
  { label: 'Contact', cmd: '/contact' },
  { label: 'Download Resume', cmd: '/resume' },
];

export default function MiniAssistant({ isOpen, onClose, onOpenResumeModal }) {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState([
    { type: 'system', text: 'HYMA_AI v1.4.0 Online. Type /help for assistance.' }
  ]);
  const consoleEndRef = useRef(null);

  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Handle escape to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const processCommand = (commandText) => {
    const trimmed = commandText.trim().toLowerCase();
    
    // Echo command
    setLogs(prev => [...prev, { type: 'user', text: commandText }]);

    setTimeout(() => {
      switch (trimmed) {
        case '/help':
          setLogs(prev => [
            ...prev,
            { type: 'system', text: 'Available Command Matrix:' },
            { type: 'info', text: '  /about      -> Profile overview' },
            { type: 'info', text: '  /skills     -> Technical skill stack' },
            { type: 'info', text: '  /projects   -> Project catalog highlights' },
            { type: 'info', text: '  /experience -> Internship details' },
            { type: 'info', text: '  /contact    -> Social coordinates & coordinates' },
            { type: 'info', text: '  /resume     -> Open interactive resume console' },
            { type: 'info', text: '  /clear      -> Flush system console logs' }
          ]);
          break;
        case '/about':
          setLogs(prev => [
            ...prev,
            { type: 'system', text: 'PROFILE FOUND: HYMA SRI KAUMUDHI DUGGIRALA' },
            { type: 'info', text: '• Education: Final-year B.Tech CSE Student (Sir C.R. Reddy College of Engineering).' },
            { type: 'info', text: '• GPA Metric: 8.6 Cumulative GPA.' },
            { type: 'info', text: '• Focus Areas: Full Stack Development (MERN/Angular) & AI/ML analytics.' },
            { type: 'success', text: 'System: Autoscrolling to [About Section]...' }
          ]);
          scrollToSection('about');
          break;
        case '/skills':
          setLogs(prev => [
            ...prev,
            { type: 'system', text: 'SCANNING TECHNICAL SKILL BUFFER...' },
            { type: 'info', text: '• Languages: Python, C, JavaScript' },
            { type: 'info', text: '• Web Architecture: React.js, Angular, Node.js, Express.js, HTML/CSS' },
            { type: 'info', text: '• Persistence: MongoDB, MySQL' },
            { type: 'info', text: '• Cloud: AWS (Solutions Architect), Oracle Cloud (OCI Professional)' },
            { type: 'info', text: '• Theoretical CS: DSA, OOP, DBMS, Computer Networks' },
            { type: 'success', text: 'System: Autoscrolling to [Skills Section]...' }
          ]);
          scrollToSection('skills');
          break;
        case '/projects':
          setLogs(prev => [
            ...prev,
            { type: 'system', text: 'PROJECT CATALOG ENUMERATION...' },
            { type: 'info', text: '1. Mental Health Prediction (Python, ML) -> PM2.5 pollution correlation' },
            { type: 'info', text: '2. GoTask App (MERN Stack) -> Productivity application with JWT' },
            { type: 'info', text: '3. Campus Event Hub (Angular, Node, Mongo) -> Event portal with RBAC' },
            { type: 'success', text: 'System: Autoscrolling to [Projects Section]...' }
          ]);
          scrollToSection('projects');
          break;
        case '/experience':
          setLogs(prev => [
            ...prev,
            { type: 'system', text: 'INTERNSHIP LOG BUFFER...' },
            { type: 'info', text: '• Infosys Springboard: Full Stack Angular Developer Intern. Built APIs with Express, designed Angular layouts.' },
            { type: 'info', text: '• AICTE Edunet: AI & Data Analytics Intern. Handled datasets, cleaned features, analyzed models.' },
            { type: 'success', text: 'System: Autoscrolling to [Experience Section]...' }
          ]);
          scrollToSection('experience');
          break;
        case '/contact':
          setLogs(prev => [
            ...prev,
            { type: 'system', text: 'COORDINATES ESTABLISHED:' },
            { type: 'info', text: '• Email ID: (Refer to contact details container)' },
            { type: 'info', text: '• GitHub: github.com/Hyma241' },
            { type: 'info', text: '• LinkedIn: linkedin.com/in/hyma-d-a2842139a' },
            { type: 'success', text: 'System: Autoscrolling to [Contact Section]...' }
          ]);
          scrollToSection('contact');
          break;
        case '/resume':
          setLogs(prev => [
            ...prev,
            { type: 'success', text: 'Launching digital resume console preview...' }
          ]);
          onOpenResumeModal();
          break;
        case '/clear':
          setLogs([{ type: 'system', text: 'Console buffer cleared.' }]);
          break;
        default:
          setLogs(prev => [
            ...prev,
            { type: 'error', text: `Command syntax unrecognized: '${commandText}'. Type /help for options.` }
          ]);
      }
    }, 150);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    processCommand(input);
    setInput('');
  };

  const scrollToSection = (id) => {
    setTimeout(() => {
      onClose();
      const el = document.getElementById(id);
      if (el) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = el.getBoundingClientRect().top;
        const offsetPosition = elementRect - bodyRect - offset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }, 800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-cyber-dark/80 backdrop-blur-md"
          />

          {/* Console Window */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="w-full max-w-2xl h-[450px] bg-slate-950 border border-cyber-neonCyan/30 rounded-xl shadow-[0_0_30px_rgba(0,240,255,0.15)] flex flex-col overflow-hidden relative z-10 font-mono"
          >
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-cyber-border">
              <div className="flex items-center space-x-2">
                <Terminal className="w-4 h-4 text-cyber-neonCyan animate-pulse" />
                <span className="text-xs font-semibold text-slate-300 font-cyber tracking-wider uppercase">
                  HYMA_SYSTEM_ASSISTANT v1.4
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-100 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Terminal Output Display */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2 text-xs text-slate-300 scrollbar-thin">
              {logs.map((log, idx) => (
                <div key={idx} className="leading-relaxed">
                  {log.type === 'user' && (
                    <div className="flex items-start">
                      <span className="text-cyber-neonPurple mr-2">guest@kaumudhi:~$</span>
                      <span className="text-white">{log.text}</span>
                    </div>
                  )}
                  {log.type === 'system' && (
                    <div className="text-cyber-neonCyan font-semibold flex items-center">
                      <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                      <span>{log.text}</span>
                    </div>
                  )}
                  {log.type === 'info' && (
                    <div className="text-slate-400 whitespace-pre-wrap">{log.text}</div>
                  )}
                  {log.type === 'success' && (
                    <div className="text-emerald-400 font-semibold">{log.text}</div>
                  )}
                  {log.type === 'error' && (
                    <div className="text-rose-400 font-semibold">{log.text}</div>
                  )}
                </div>
              ))}
              <div ref={consoleEndRef} />
            </div>

            {/* Quick Suggestions presets */}
            <div className="px-4 py-2 border-t border-slate-900 bg-slate-950 flex flex-wrap gap-1.5 items-center">
              <span className="text-[10px] uppercase text-slate-500 mr-1.5">Preset:</span>
              {PRESETS.map((preset) => (
                <button
                  key={preset.cmd}
                  onClick={() => processCommand(preset.cmd)}
                  className="px-2 py-1 text-[10px] text-slate-400 hover:text-cyber-neonCyan bg-slate-900 border border-slate-800 hover:border-cyber-neonCyan/40 rounded transition-all duration-300"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Command Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center px-4 py-3 bg-slate-900 border-t border-cyber-border"
            >
              <span className="text-cyber-neonCyan mr-2 text-sm font-bold">▶</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type command (e.g. /help) or click presets..."
                className="flex-1 bg-transparent border-none outline-none text-xs text-white placeholder-slate-500 focus:ring-0"
                autoFocus
              />
              <button
                type="submit"
                className="p-1.5 text-cyber-neonCyan hover:bg-cyber-neonCyan/10 border border-transparent rounded-md transition-all duration-300"
              >
                <CornerDownLeft className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
