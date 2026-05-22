import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import SpotlightCard from '../components/SpotlightCard';
import { 
  Code2, 
  Terminal, 
  Server, 
  Database, 
  Cloud, 
  Cpu, 
  Wrench 
} from 'lucide-react';

const SKILLS_DATA = [
  {
    category: 'Programming',
    icon: <Terminal className="w-5 h-5 text-cyber-neonCyan" />,
    color: 'group-hover:border-cyber-neonCyan/40 shadow-[0_0_20px_rgba(0,240,255,0.05)]',
    glowColor: 'bg-cyber-neonCyan',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'C Language', level: 85 },
      { name: 'JavaScript', level: 80 }
    ]
  },
  {
    category: 'Frontend Development',
    icon: <Code2 className="w-5 h-5 text-cyber-neonPurple" />,
    color: 'group-hover:border-cyber-neonPurple/40 shadow-[0_0_20px_rgba(189,0,255,0.05)]',
    glowColor: 'bg-cyber-neonPurple',
    skills: [
      { name: 'React.js', level: 85 },
      { name: 'Angular', level: 80 },
      { name: 'HTML & CSS', level: 90 }
    ]
  },
  {
    category: 'Backend Architecture',
    icon: <Server className="w-5 h-5 text-cyber-neonBlue" />,
    color: 'group-hover:border-cyber-neonBlue/40 shadow-[0_0_20px_rgba(0,114,255,0.05)]',
    glowColor: 'bg-cyber-neonBlue',
    skills: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 85 }
    ]
  },
  {
    category: 'Databases',
    icon: <Database className="w-5 h-5 text-emerald-400" />,
    color: 'group-hover:border-emerald-400/40 shadow-[0_0_20px_rgba(52,211,153,0.05)]',
    glowColor: 'bg-emerald-400',
    skills: [
      { name: 'MongoDB', level: 80 },
      { name: 'MySQL', level: 85 }
    ]
  },
  {
    category: 'Cloud Services',
    icon: <Cloud className="w-5 h-5 text-cyber-neonPink" />,
    color: 'group-hover:border-cyber-neonPink/40 shadow-[0_0_20px_rgba(255,0,127,0.05)]',
    glowColor: 'bg-cyber-neonPink',
    skills: [
      { name: 'AWS (Solutions Architect)', level: 75 },
      { name: 'OCI (Professional)', level: 80 }
    ]
  },
  {
    category: 'Core Computer Science',
    icon: <Cpu className="w-5 h-5 text-amber-400" />,
    color: 'group-hover:border-amber-400/40 shadow-[0_0_20px_rgba(251,191,36,0.05)]',
    glowColor: 'bg-amber-400',
    skills: [
      { name: 'Data Structures & Algorithms', level: 80 },
      { name: 'Object-Oriented Programming (OOP)', level: 85 },
      { name: 'DBMS & Query Writing', level: 85 },
      { name: 'Computer Networks (CN)', level: 75 }
    ]
  },
  {
    category: 'Tools & Ecosystems',
    icon: <Wrench className="w-5 h-5 text-slate-300" />,
    color: 'group-hover:border-slate-300/40 shadow-[0_0_20px_rgba(203,213,225,0.05)]',
    glowColor: 'bg-slate-300',
    skills: [
      { name: 'Git & GitHub', level: 90 },
      { name: 'VSCode IDE', level: 95 },
      { name: 'Linux Terminal', level: 80 }
    ]
  }
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 max-w-7xl mx-auto px-4 md:px-8 relative z-10"
    >
      <SectionHeader index={2} title="Skills Inventory" subtitle="EXPERTISE" />

      {/* Grid wrapper */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILLS_DATA.map((cat, catIdx) => (
          <motion.div
            key={catIdx}
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: catIdx * 0.05 }}
            className="flex"
          >
            <SpotlightCard className={`p-6 flex flex-col justify-between flex-grow ${cat.color}`}>
              <div className="space-y-6 text-left">
                {/* Category Header */}
                <div className="flex items-center space-x-3 pb-3 border-b border-slate-900">
                  {cat.icon}
                  <h3 className="font-cyber font-bold tracking-widest text-xs uppercase text-slate-200">
                    {cat.category}
                  </h3>
                </div>

                {/* Skills progress meters */}
                <div className="space-y-4">
                  {cat.skills.map((skill, skillIdx) => (
                    <div key={skillIdx} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-sans text-slate-400">
                        <span className="font-medium group-hover:text-slate-200 transition-colors duration-300">
                          {skill.name}
                        </span>
                        <span className="font-cyber font-bold text-[10px]">
                          {skill.level}%
                        </span>
                      </div>
                      
                      {/* Meter bar */}
                      <div className="h-1 w-full bg-slate-950 border border-slate-900/60 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: 'easeOut', delay: skillIdx * 0.05 }}
                          className={`h-full ${cat.glowColor} rounded-full`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
