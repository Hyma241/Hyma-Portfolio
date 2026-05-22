import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import SpotlightCard from '../components/SpotlightCard';
import { ExternalLink, Activity, CheckSquare, Calendar, X, ArrowUpRight } from 'lucide-react';
import { Github } from '../components/BrandIcons';

const PROJECTS_DATA = [
  {
    id: 'mental-health',
    title: 'Mental Health Prediction via PM2.5',
    desc: 'Machine learning model predicting mental health indicators using PM2.5 air pollution data with robust feature engineering.',
    longDesc: 'Designed and evaluated a predictive machine learning pipeline that establishes the correlation between regional PM2.5 air particulate concentrations and mental health distress flags. Handled missing data imputations, conducted outlier detection, performed min-max scaling, and evaluated multiple classification models.',
    icon: <Activity className="w-10 h-10 text-cyber-neonCyan" />,
    visualClass: 'bg-gradient-to-br from-cyber-neonCyan/10 via-cyber-dark to-cyber-neonPurple/5',
    tech: ['Python', 'pandas', 'NumPy', 'scikit-learn'],
    github: 'https://github.com/Hyma241',
    demo: '#',
    highlights: [
      'Engineered multi-variant pollution matrices.',
      'Tested Random Forest and Gradient Boosting models.',
      'Achieved significant predictive recall accuracy.'
    ]
  },
  {
    id: 'gotask',
    title: 'GoTask Productivity App',
    desc: 'Full-stack MERN productivity application featuring secure JWT authentication, CRUD workflows, and responsive lists.',
    longDesc: 'A premium task tracking tool featuring secure user accounts, workspace categorizations, sorting filters, and subtask dependencies. Implemented REST API standards on Express with database indexing in MongoDB to optimize read operations.',
    icon: <CheckSquare className="w-10 h-10 text-cyber-neonPurple" />,
    visualClass: 'bg-gradient-to-br from-cyber-neonPurple/10 via-cyber-dark to-cyber-neonBlue/5',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/Hyma241',
    demo: '#',
    highlights: [
      'JSON Web Tokens (JWT) for secure authentication.',
      'Optimized MongoDB indexing for fast list queries.',
      'Responsive workspace layout for mobile/desktop.'
    ]
  },
  {
    id: 'event-hub',
    title: 'Campus Event Hub',
    desc: 'Comprehensive event management platform featuring role-based access control, registration forms, and administrator dashboards.',
    longDesc: 'Designed a unified portal for campus clubs to schedule events, manage RSVPs, compile attendee metrics, and assign editing scopes. Implemented hierarchical Role-Based Access Controls (RBAC) separating student users, club organizers, and university admins.',
    icon: <Calendar className="w-10 h-10 text-cyber-neonBlue" />,
    visualClass: 'bg-gradient-to-br from-cyber-neonBlue/10 via-cyber-dark to-cyber-neonPink/5',
    tech: ['Angular', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/Hyma241',
    demo: '#',
    highlights: [
      'Role-Based Access Control (RBAC) security models.',
      'Dynamic event registration and attendee sheets.',
      'Custom Angular forms with validation logic.'
    ]
  }
];

export default function Projects() {
  const [activeModalId, setActiveModalId] = useState(null);
  const activeProject = PROJECTS_DATA.find((p) => p.id === activeModalId);

  return (
    <section
      id="projects"
      className="py-20 max-w-7xl mx-auto px-4 md:px-8 relative z-10"
    >
      <SectionHeader index={3} title="Key Project Portfolio" subtitle="WORK" />

      {/* Grid of project cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
        {PROJECTS_DATA.map((proj) => (
          <SpotlightCard
            key={proj.id}
            className="flex flex-col h-[400px] justify-between glass-card-hover group border border-cyber-border"
          >
            {/* Visual Graphic Element */}
            <div className={`h-40 w-full relative flex items-center justify-center border-b border-slate-900 ${proj.visualClass}`}>
              {/* Floating icon */}
              <div className="absolute transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                {proj.icon}
              </div>
              <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowUpRight className="w-4 h-4 text-cyber-neonCyan" />
              </div>
            </div>

            {/* Content info wrapper */}
            <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h3 className="font-cyber font-bold text-slate-100 text-sm md:text-base uppercase group-hover:text-cyber-neonCyan transition-colors duration-300">
                  {proj.title}
                </h3>
                <p className="text-xs text-slate-400 font-sans leading-relaxed line-clamp-2">
                  {proj.desc}
                </p>
              </div>

              <div className="space-y-4">
                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5">
                  {proj.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 text-[9px] font-cyber tracking-wider uppercase border border-slate-800 rounded bg-slate-950/60 text-slate-400 group-hover:text-cyber-neonCyan group-hover:border-cyber-neonCyan/30 transition-all duration-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* View Details Action */}
                <button
                  onClick={() => setActiveModalId(proj.id)}
                  className="w-full text-center py-2 text-[10px] font-cyber tracking-widest uppercase font-bold text-slate-300 group-hover:text-cyber-dark bg-slate-900 border border-slate-800 group-hover:bg-cyber-neonCyan group-hover:border-cyber-neonCyan transition-all duration-300 rounded-md interactive-hover"
                >
                  View Details
                </button>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Details modal overlays */}
      <AnimatePresence>
        {activeModalId && activeProject && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            {/* Modal Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalId(null)}
              className="absolute inset-0 bg-cyber-dark/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-xl bg-slate-950 border border-cyber-neonCyan/30 rounded-xl shadow-[0_0_30px_rgba(0,240,255,0.15)] overflow-hidden relative z-10 font-sans"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 bg-slate-900/60 border-b border-cyber-border">
                <div className="flex items-center space-x-3">
                  {activeProject.icon}
                  <h3 className="font-cyber font-bold text-slate-100 uppercase tracking-wider text-sm md:text-base">
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveModalId(null)}
                  className="p-1 rounded bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable details */}
              <div className="p-6 space-y-6 text-left max-h-[70vh] overflow-y-auto scrollbar-thin">
                {/* Description */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-cyber tracking-widest text-slate-500 uppercase">
                    Project Overview
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activeProject.longDesc}
                  </p>
                </div>

                {/* Highlights / Features Checklist */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-cyber tracking-widest text-slate-500 uppercase">
                    Technical Architecture Highlights
                  </h4>
                  <ul className="space-y-2">
                    {activeProject.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start text-xs text-slate-400 space-x-2">
                        <span className="text-cyber-neonCyan font-bold mr-1.5 mt-0.5">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech stack badges list */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-cyber tracking-widest text-slate-500 uppercase">
                    Technologies Employed
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 text-[9px] font-cyber tracking-widest uppercase border border-cyber-neonCyan/25 bg-cyber-neonCyan/5 text-cyber-neonCyan rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer actions */}
              <div className="flex px-6 py-4 bg-slate-900/60 border-t border-cyber-border gap-4">
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center space-x-2 py-2 text-xs font-cyber font-bold tracking-widest uppercase border border-slate-700 bg-slate-950 hover:bg-slate-900 text-slate-200 hover:text-white rounded-md transition-all duration-300 interactive-hover"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Src</span>
                </a>
                
                <button
                  onClick={() => alert("Interactive system demo is simulated. The source codebase is configured in the repository.")}
                  className="flex-1 flex items-center justify-center space-x-2 py-2 text-xs font-cyber font-bold tracking-widest uppercase bg-gradient-to-r from-cyber-neonCyan to-cyber-neonBlue text-cyber-dark hover:shadow-neon-cyan rounded-md transition-all duration-300 interactive-hover"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Sandbox</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
