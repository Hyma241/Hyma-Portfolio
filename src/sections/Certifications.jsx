import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import SpotlightCard from '../components/SpotlightCard';
import { Award, ShieldAlert, BadgeCheck, Compass } from 'lucide-react';

const CERTIFICATES = [
  { title: 'OCI Data Science Professional', issuer: 'Oracle', type: 'Professional Cloud' },
  { title: 'AWS Solutions Architect', issuer: 'Amazon Web Services', type: 'Cloud Architecture' },
  { title: 'Python Programming', issuer: 'Standard Academy', type: 'Core Language' },
  { title: 'AI for All', issuer: 'Intel / NITI Aayog', type: 'Machine Learning' },
  { title: 'Angular Full Stack Development', issuer: 'Infosys Springboard', type: 'Web Architecture' },
  { title: 'Basic Data Science', issuer: 'Cognitive Class AI', type: 'Analytics' },
  { title: 'GitHub Copilot Fundamentals', issuer: 'GitHub', type: 'AI Productivity' },
  { title: 'HackerRank Python Certification', issuer: 'HackerRank', type: 'Core Language' }
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-20 max-w-7xl mx-auto px-4 md:px-8 relative z-10"
    >
      <SectionHeader index={5} title="Accredited Certifications" subtitle="QUALIFICATIONS" />

      {/* Grid structure */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
        {CERTIFICATES.map((cert, idx) => (
          <motion.div
            key={idx}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            className="flex"
          >
            <SpotlightCard className="p-5 flex flex-col justify-between flex-grow glass-card-hover border border-cyber-border/80">
              <div className="space-y-4">
                {/* Visual badge indicator */}
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-lg bg-cyber-neonPurple/10 border border-cyber-neonPurple/30 flex items-center justify-center text-cyber-neonPurple shadow-[0_0_8px_rgba(189,0,255,0.1)]">
                    <Award className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] font-cyber tracking-widest text-slate-500 uppercase">
                    ID: {String(idx + 109).padStart(3, '0')}
                  </span>
                </div>

                {/* Title and Issuer */}
                <div className="space-y-1">
                  <h3 className="font-cyber font-bold text-xs md:text-sm text-slate-200 uppercase leading-snug tracking-wide group-hover:text-cyber-neonCyan transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-[10px] font-space text-cyber-neonCyan uppercase tracking-wider font-semibold">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              {/* Tag Category Footer */}
              <div className="mt-6 pt-3 border-t border-slate-900 flex items-center justify-between">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-cyber">
                  {cert.type}
                </span>
                <span className="text-[9px] font-cyber text-emerald-400 font-semibold tracking-wider flex items-center uppercase">
                  <BadgeCheck className="w-3 h-3 mr-1" /> Verified
                </span>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
