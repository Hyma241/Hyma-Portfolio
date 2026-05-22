import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import SpotlightCard from '../components/SpotlightCard';
import { BookOpen, BrainCircuit, Rocket, ShieldCheck } from 'lucide-react';

export default function About() {
  const mindsets = [
    {
      icon: <BrainCircuit className="w-6 h-6 text-cyber-neonCyan" />,
      title: 'Problem-Solving Rigor',
      desc: 'Approaching data structures and algorithms with analytical discipline. Passionate about resolving complex software bottlenecks.'
    },
    {
      icon: <Rocket className="w-6 h-6 text-cyber-neonPurple" />,
      title: 'AI/ML Focus',
      desc: 'Leveraging data-driven insights. Built predictive models utilizing machine learning paradigms, regression, and data analytics.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
      title: 'Cloud & Standards',
      desc: 'Committed to scalable deployment. Certified OCI and AWS developer aiming for cloud-native robust architectures.'
    }
  ];

  const learningList = [
    { topic: 'Deep Learning & Neural Networks', progress: 75, detail: 'TensorFlow, CNNs' },
    { topic: 'Next.js & Serverless Web Arch', progress: 85, detail: 'App Router, Edge Functions' },
    { topic: 'Cloud Architecting & Kubernetes', progress: 65, detail: 'Microservices orchestration' }
  ];

  return (
    <section
      id="about"
      className="py-20 max-w-7xl mx-auto px-4 md:px-8 relative z-10"
    >
      <SectionHeader index={1} title="About Me" subtitle="PROFILE" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Profile Overview */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 flex flex-col space-y-6 text-left h-full"
        >
          <SpotlightCard className="p-6 md:p-8 flex flex-col justify-between h-full">
            <div className="space-y-6">
              <h3 className="text-xl font-bold font-cyber text-slate-100 uppercase tracking-wider">
                Full-Stack Engineer & AI/ML Student
              </h3>
              <p className="text-sm text-slate-400 font-sans leading-relaxed">
                Currently pursuing my final-year in **B.Tech Computer Science Engineering** at Sir C.R. Reddy College of Engineering. I focus on the intersection of modern full-stack web applications and machine learning predictive modeling.
              </p>
              <p className="text-sm text-slate-400 font-sans leading-relaxed">
                As a developer, I focus on clean code structure, modern state management, and reliable backend APIs. I am an active learner, quickly adapting to new frameworks and tools to solve problems, whether working on full-stack web apps or processing datasets.
              </p>
            </div>
            
            {/* Mindsets Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 mt-8 border-t border-slate-900">
              {mindsets.map((item, idx) => (
                <div key={idx} className="flex flex-col space-y-2">
                  <div className="flex items-center space-x-2">
                    {item.icon}
                    <span className="text-xs font-cyber text-slate-200 font-bold uppercase tracking-wider">
                      {item.title.split(' ')[0]}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Right Currently Learning */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:col-span-5 flex flex-col h-full"
        >
          <SpotlightCard className="p-6 md:p-8 flex flex-col justify-between h-full">
            <div className="space-y-6">
              <div className="flex items-center space-x-3 text-cyber-neonPurple">
                <BookOpen className="w-5 h-5" />
                <h3 className="text-sm font-cyber font-bold tracking-widest uppercase text-slate-200">
                  Currently Learning
                </h3>
              </div>
              
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                Constantly expanding my skillset. Here are the core areas I am currently diving deep into:
              </p>
              
              <div className="space-y-6 pt-4">
                {learningList.map((item, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between text-xs font-sans">
                      <span className="text-slate-300 font-medium">{item.topic}</span>
                      <span className="text-cyber-neonPurple font-cyber font-bold">{item.progress}%</span>
                    </div>
                    {/* Glowing Progress bar */}
                    <div className="h-1.5 w-full bg-slate-950 border border-slate-900 rounded-full overflow-hidden relative">
                      <div
                        className="h-full bg-gradient-to-r from-cyber-neonPurple to-cyber-neonPink rounded-full shadow-[0_0_8px_#bd00ff]"
                        style={{ width: `${item.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-[10px] text-slate-500 block text-left">
                      Focus: {item.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Quote Tag */}
            <div className="mt-8 pt-4 border-t border-slate-900 flex items-center space-x-3 text-left">
              <div className="w-2 h-2 rounded-full bg-cyber-neonPurple"></div>
              <span className="text-[10px] uppercase font-cyber text-slate-500 tracking-wider">
                Goal: Cloud-Native Artificial Generalist
              </span>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
