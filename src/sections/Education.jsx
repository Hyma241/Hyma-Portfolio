import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import SpotlightCard from '../components/SpotlightCard';
import { GraduationCap, Award, Calendar, BookMarked } from 'lucide-react';

const COURSES = [
  'Data Structures & Algorithms',
  'Object Oriented Programming',
  'Database Management Systems',
  'Computer Networks',
  'Operating Systems',
  'Software Engineering & DevOps'
];

export default function Education() {
  return (
    <section
      id="education"
      className="py-20 max-w-4xl mx-auto px-4 md:px-8 relative z-10"
    >
      <SectionHeader index={6} title="Academic Background" subtitle="EDUCATION" />

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full text-left"
      >
        <SpotlightCard className="p-6 md:p-8 border border-cyber-border">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left Degree Column */}
            <div className="md:col-span-8 space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-neonCyan to-cyber-neonBlue flex items-center justify-center text-cyber-dark shadow-[0_0_12px_#00f0ff] flex-shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                
                <div className="space-y-1">
                  <span className="text-[10px] font-cyber text-cyber-neonCyan font-bold tracking-widest uppercase">
                    Bachelor of Technology
                  </span>
                  <h3 className="text-xl font-bold font-cyber text-slate-100 uppercase tracking-wide">
                    Computer Science & Engineering
                  </h3>
                  <p className="text-sm font-space text-slate-400">
                    Sir C.R. Reddy College of Engineering
                  </p>
                </div>
              </div>

              {/* Coursework list */}
              <div className="space-y-3 pt-4 border-t border-slate-900">
                <h4 className="text-xs font-cyber tracking-widest text-slate-500 uppercase flex items-center">
                  <BookMarked className="w-4 h-4 mr-2 text-cyber-neonPurple" />
                  Key Academic Core Courses
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {COURSES.map((course, idx) => (
                    <div key={idx} className="flex items-center text-xs text-slate-400 space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyber-neonCyan flex-shrink-0" />
                      <span>{course}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Stat Column */}
            <div className="md:col-span-4 flex flex-col items-center justify-center p-6 bg-slate-950/60 border border-slate-900 rounded-xl space-y-4 text-center md:h-full">
              {/* CGPA display */}
              <div className="relative flex items-center justify-center w-28 h-28 rounded-full border-4 border-dashed border-cyber-neonPurple/30 p-2">
                {/* Glowing ring animation */}
                <div className="absolute inset-0 rounded-full border border-cyber-neonCyan/40 animate-ping opacity-25"></div>
                <div className="flex flex-col items-center justify-center">
                  <span className="text-3xl font-cyber font-bold text-cyber-neonCyan glow-text-cyan">
                    8.6
                  </span>
                  <span className="text-[9px] font-cyber text-slate-500 uppercase tracking-widest">
                    CGPA
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-center space-x-1.5 text-xs text-slate-400 font-cyber">
                  <Calendar className="w-3.5 h-3.5 text-cyber-neonPurple" />
                  <span>2023 - 2027</span>
                </div>
                <span className="text-[10px] font-cyber text-emerald-400 font-semibold uppercase tracking-wider block">
                  ● ACTIVE CANDIDATE
                </span>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
    </section>
  );
}
