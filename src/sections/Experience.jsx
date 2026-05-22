import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import SpotlightCard from '../components/SpotlightCard';
import { Calendar, Briefcase, ChevronRight } from 'lucide-react';

const EXPERIENCES = [
  {
    role: 'Angular Full Stack Developer Intern',
    company: 'Infosys Springboard',
    duration: 'April 2025 - June 2025',
    desc: 'Participated in full-stack training modules and code sprints, building frontend components and linking backend microservices.',
    points: [
      'Built reusable frontend views using Angular component trees, routing modules, and reactive validation forms.',
      'Developed and integrated RESTful backend APIs on Node.js and Express to process data flows.',
      'Designed responsive UI mockups following strict design guidelines.'
    ],
    tech: ['Angular', 'Node.js', 'Express.js', 'REST APIs', 'CSS Grid']
  },
  {
    role: 'AI & Data Analytics Intern',
    company: 'AICTE Edunet',
    duration: 'January 2025 - March 2025',
    desc: 'Analyzed datasets using analytical scripting languages to extract structural features and clean predictive models.',
    points: [
      'Studied foundational Artificial Intelligence paradigms, data science methodologies, and supervised ML models.',
      'Conducted Exploratory Data Analysis (EDA) on datasets, performing feature mapping and correlation grids.',
      'Compiled metrics evaluating regression and decision tree classification models.'
    ],
    tech: ['Python', 'Data Analytics', 'scikit-learn', 'pandas', 'NumPy']
  }
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 max-w-5xl mx-auto px-4 md:px-8 relative z-10"
    >
      <SectionHeader index={4} title="Professional Internships" subtitle="HISTORY" />

      {/* Timeline core wrapper */}
      <div className="relative border-l border-slate-900 ml-4 md:ml-6 pl-8 space-y-12">
        {/* Neon light timeline line highlight */}
        <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-cyber-neonCyan via-cyber-neonPurple to-transparent pointer-events-none"></div>

        {EXPERIENCES.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="relative text-left"
          >
            {/* Pulsing Timeline Dot Icon */}
            <span className="absolute -left-[45px] top-1 bg-cyber-dark border border-cyber-neonCyan/50 w-8 h-8 rounded-full flex items-center justify-center text-cyber-neonCyan timeline-dot">
              <Briefcase className="w-3.5 h-3.5" />
            </span>

            <SpotlightCard className="p-6 md:p-8 border border-cyber-border">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-900">
                {/* Title & Company */}
                <div className="space-y-1">
                  <h3 className="text-lg font-bold font-cyber text-slate-100 uppercase tracking-wide group-hover:text-cyber-neonCyan transition-colors">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-space text-cyber-neonCyan font-semibold uppercase tracking-wider">
                    {exp.company}
                  </p>
                </div>

                {/* Duration */}
                <div className="flex items-center space-x-2 text-xs text-slate-500 font-cyber font-medium border border-slate-900 bg-slate-950/40 px-3 py-1 rounded-full w-fit">
                  <Calendar className="w-3.5 h-3.5 text-cyber-neonPurple" />
                  <span>{exp.duration}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs md:text-sm text-slate-400 font-sans leading-relaxed mb-6">
                {exp.desc}
              </p>

              {/* Specific Bullet Points */}
              <div className="space-y-3 mb-6">
                {exp.points.map((pt, ptIdx) => (
                  <div key={ptIdx} className="flex items-start text-xs text-slate-400 space-x-2">
                    <ChevronRight className="w-4 h-4 text-cyber-neonPurple flex-shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              {/* Technologies badging */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-900/60">
                {exp.tech.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2 py-0.5 text-[9px] font-cyber tracking-wider uppercase border border-slate-800 rounded bg-slate-950/60 text-slate-400 group-hover:text-cyber-neonCyan group-hover:border-cyber-neonCyan/30 transition-all duration-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
