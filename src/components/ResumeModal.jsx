import { X, Printer, Download, MapPin, Mail } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { motion, AnimatePresence } from 'framer-motion';

export default function ResumeModal({ isOpen, onClose }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-cyber-dark/85 backdrop-blur-md print:hidden"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-4xl h-[90vh] bg-slate-950 border border-cyber-neonCyan/30 rounded-xl shadow-[0_0_40px_rgba(0,240,255,0.2)] flex flex-col overflow-hidden relative z-10 font-sans print:absolute print:inset-0 print:h-auto print:w-full print:bg-white print:text-black print:border-none print:shadow-none"
          >
            {/* Header controls (Hidden during print) */}
            <div className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-cyber-border print:hidden">
              <span className="font-cyber font-bold text-xs tracking-widest text-slate-300 uppercase">
                Interactive Resume Terminal
              </span>
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={handlePrint}
                  className="px-3.5 py-1.5 text-[10px] font-cyber tracking-widest uppercase font-bold bg-cyber-neonCyan text-cyber-dark hover:shadow-neon-cyan rounded flex items-center space-x-1.5 transition-all duration-300 interactive-hover"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                
                <button
                  onClick={onClose}
                  className="p-1 bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-100 rounded transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Resume Sheet Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 bg-slate-950 text-slate-200 scrollbar-thin print:bg-white print:text-black print:overflow-visible print:p-0">
              
              {/* PRINT STYLE OVERRIDES */}
              <style dangerouslySetInnerHTML={{__html: `
                @media print {
                  body { background: white !important; color: black !important; }
                  .print-text-dark { color: #1e293b !important; }
                  .print-text-muted { color: #64748b !important; }
                  .print-border-light { border-color: #e2e8f0 !important; }
                  .print-bg-light { background-color: #f8fafc !important; }
                  .print-badge { border: 1px solid #cbd5e1 !important; color: #1e293b !important; background: transparent !important; }
                }
              `}} />

              {/* Resume Header */}
              <div className="text-left border-b border-slate-900 pb-6 print-border-light">
                <h1 className="text-3xl font-extrabold font-cyber tracking-wide text-slate-100 print:text-2xl print-text-dark uppercase">
                  Hyma Sri Kaumudhi Duggirala
                </h1>
                <p className="text-sm font-space text-cyber-neonCyan font-semibold tracking-wider uppercase mt-1 print-text-muted">
                  Computer Science Engineering Student // Full Stack & AI/ML Developer
                </p>
                
                {/* Contact items */}
                <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-xs text-slate-400 print-text-muted">
                  <div className="flex items-center space-x-1.5">
                    <MapPin className="w-3.5 h-3.5 text-cyber-neonPurple print-text-muted" />
                    <span>Andhra Pradesh, India</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Mail className="w-3.5 h-3.5 text-cyber-neonPurple print-text-muted" />
                    <span>hyma241.d@gmail.com</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Linkedin className="w-3.5 h-3.5 text-cyber-neonPurple print-text-muted" />
                    <span>linkedin.com/in/hyma-d-a2842139a</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Github className="w-3.5 h-3.5 text-cyber-neonPurple print-text-muted" />
                    <span>github.com/Hyma241</span>
                  </div>
                </div>
              </div>

              {/* Two Column Layout */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-left">
                {/* Left Column: Education, Skills */}
                <div className="md:col-span-4 space-y-6">
                  {/* Education */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-cyber font-bold tracking-widest text-slate-400 print-text-dark uppercase pb-1 border-b border-slate-900 print-border-light">
                      Education
                    </h3>
                    <div className="space-y-2 text-xs">
                      <p className="font-semibold text-slate-200 print-text-dark">B.Tech in CSE</p>
                      <p className="text-slate-400 print-text-muted leading-tight">Sir C.R. Reddy College of Engineering</p>
                      <div className="flex justify-between text-slate-500 print-text-muted font-cyber text-[10px] mt-1">
                        <span>2023 - 2027</span>
                        <span className="font-bold text-cyber-neonCyan print-text-dark">CGPA: 8.6</span>
                      </div>
                    </div>
                  </div>

                  {/* Tech stack categorization */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-cyber font-bold tracking-widest text-slate-400 print-text-dark uppercase pb-1 border-b border-slate-900 print-border-light">
                      Technical Skills
                    </h3>
                    <div className="space-y-2 text-[11px]">
                      <div>
                        <span className="font-cyber font-bold text-slate-400 print-text-dark uppercase block text-[9px] mb-1">Languages</span>
                        <p className="text-slate-300 print-text-muted">Python, C, JavaScript, SQL, HTML, CSS</p>
                      </div>
                      <div>
                        <span className="font-cyber font-bold text-slate-400 print-text-dark uppercase block text-[9px] mb-1">Web Development</span>
                        <p className="text-slate-300 print-text-muted">React.js, Angular, Node.js, Express.js</p>
                      </div>
                      <div>
                        <span className="font-cyber font-bold text-slate-400 print-text-dark uppercase block text-[9px] mb-1">Databases & Cloud</span>
                        <p className="text-slate-300 print-text-muted">MongoDB, MySQL, AWS (Solution Architect), OCI (Professional)</p>
                      </div>
                      <div>
                        <span className="font-cyber font-bold text-slate-400 print-text-dark uppercase block text-[9px] mb-1">Core CS</span>
                        <p className="text-slate-300 print-text-muted">DSA, OOP, DBMS, Computer Networks</p>
                      </div>
                    </div>
                  </div>

                  {/* Certifications Badges */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-cyber font-bold tracking-widest text-slate-400 print-text-dark uppercase pb-1 border-b border-slate-900 print-border-light">
                      Certifications
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        'OCI Data Science Prof.',
                        'AWS Solutions Arch.',
                        'Python Prog.',
                        'AI for All',
                        'Angular Full Stack',
                        'Basic Data Science',
                        'GitHub Copilot Fundamentals'
                      ].map((cert, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 text-[9px] border border-slate-800 rounded bg-slate-950 text-slate-400 print-badge"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Internships, Projects */}
                <div className="md:col-span-8 space-y-6">
                  {/* Experience */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-cyber font-bold tracking-widest text-slate-400 print-text-dark uppercase pb-1 border-b border-slate-900 print-border-light">
                      Internship History
                    </h3>

                    {/* Infosys */}
                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-bold text-slate-200 print-text-dark">Angular Full Stack Developer Intern</span>
                          <p className="text-[10px] font-space text-cyber-neonCyan font-semibold uppercase tracking-wider print-text-muted">Infosys Springboard</p>
                        </div>
                        <span className="text-[10px] font-cyber text-slate-500 print-text-muted">04/2025 - 06/2025</span>
                      </div>
                      <ul className="list-disc pl-4 space-y-1 text-slate-400 print-text-muted leading-relaxed">
                        <li>Built interactive layouts and custom validation forms inside Angular component trees.</li>
                        <li>Configured secure routing modules and integrated backend Node/Express REST APIs.</li>
                      </ul>
                    </div>

                    {/* AICTE */}
                    <div className="space-y-1.5 text-xs mt-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-bold text-slate-200 print-text-dark">AI & Data Analytics Intern</span>
                          <p className="text-[10px] font-space text-cyber-neonCyan font-semibold uppercase tracking-wider print-text-muted">AICTE Edunet</p>
                        </div>
                        <span className="text-[10px] font-cyber text-slate-500 print-text-muted">01/2025 - 03/2025</span>
                      </div>
                      <ul className="list-disc pl-4 space-y-1 text-slate-400 print-text-muted leading-relaxed">
                        <li>Conducted Exploratory Data Analysis (EDA) on datasets, performing model evaluation.</li>
                        <li>Studied Artificial Intelligence concepts, features correlations, and ML classification metrics.</li>
                      </ul>
                    </div>
                  </div>

                  {/* Projects */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-cyber font-bold tracking-widest text-slate-400 print-text-dark uppercase pb-1 border-b border-slate-900 print-border-light">
                      Core Academic Projects
                    </h3>

                    {/* Project A */}
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between items-baseline">
                        <span className="font-bold text-slate-200 print-text-dark">Mental Health Prediction via PM2.5</span>
                        <span className="text-[10px] text-slate-500 print-text-muted">Python, scikit-learn</span>
                      </div>
                      <p className="text-slate-400 print-text-muted leading-relaxed">
                        Built predictive machine learning models tracing regional pollution parameters and mental health distress thresholds. Evaluated model accuracy, recall, and features significance.
                      </p>
                    </div>

                    {/* Project B */}
                    <div className="space-y-1 text-xs mt-3">
                      <div className="flex justify-between items-baseline">
                        <span className="font-bold text-slate-200 print-text-dark">GoTask Productivity Platform</span>
                        <span className="text-[10px] text-slate-500 print-text-muted">React, Node, Express, MongoDB</span>
                      </div>
                      <p className="text-slate-400 print-text-muted leading-relaxed">
                        Designed MERN-based workspace organizing CRUD tasks, secured using JWT logins and REST services.
                      </p>
                    </div>

                    {/* Project C */}
                    <div className="space-y-1 text-xs mt-3">
                      <div className="flex justify-between items-baseline">
                        <span className="font-bold text-slate-200 print-text-dark">Campus Event Hub Platform</span>
                        <span className="text-[10px] text-slate-500 print-text-muted">Angular, Node, Express, MongoDB</span>
                      </div>
                      <p className="text-slate-400 print-text-muted leading-relaxed">
                        Constructed portal for campus club events utilizing Role-Based Access Control security models and registrations charts.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
