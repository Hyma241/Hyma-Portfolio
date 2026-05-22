import { motion } from 'framer-motion';

export default function SectionHeader({ title, subtitle, index }) {
  return (
    <div className="flex flex-col space-y-2 mb-12 text-left">
      {/* Index Tracker Tag */}
      <div className="flex items-center space-x-2 text-[10px] md:text-xs font-cyber tracking-[0.35em] text-cyber-neonCyan uppercase font-semibold">
        <span>// {String(index).padStart(2, '0')}.</span>
        <span className="text-slate-500">{subtitle}</span>
      </div>

      {/* Main Title Row */}
      <div className="flex items-center space-x-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold font-cyber tracking-wide text-slate-100 uppercase">
          {title}
        </h2>
        {/* Glow Line Indicator */}
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: '60px' }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-[2px] bg-gradient-to-r from-cyber-neonCyan to-transparent hidden sm:block"
        />
      </div>
    </div>
  );
}
