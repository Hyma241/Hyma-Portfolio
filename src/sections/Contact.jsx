import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import SpotlightCard from '../components/SpotlightCard';
import { Mail, Send, AlertTriangle, Terminal } from 'lucide-react';
import { Github, Linkedin } from '../components/BrandIcons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear specific error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name field is required';
    if (!formData.subject.trim()) tempErrors.subject = 'Subject field is required';
    if (!formData.message.trim()) tempErrors.message = 'Message body is required';
    
    // Email regex check
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        tempErrors.email = 'Please enter a valid email address';
      }
    }
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate API connection
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset success status after delay
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  const socialLinks = [
    {
      name: 'GitHub',
      icon: <Github className="w-5 h-5" />,
      url: 'https://github.com/Hyma241',
      color: 'hover:text-cyber-neonCyan hover:border-cyber-neonCyan hover:shadow-neon-cyan'
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin className="w-5 h-5" />,
      url: 'https://www.linkedin.com/in/hyma-d-a2842139a',
      color: 'hover:text-cyber-neonPurple hover:border-cyber-neonPurple hover:shadow-neon-purple'
    },
    {
      name: 'Email Direct',
      icon: <Mail className="w-5 h-5" />,
      url: 'mailto:hyma241.d@gmail.com',
      color: 'hover:text-cyber-neonPink hover:border-cyber-neonPink hover:shadow-neon-pink'
    }
  ];

  return (
    <section
      id="contact"
      className="py-20 max-w-7xl mx-auto px-4 md:px-8 relative z-10"
    >
      <SectionHeader index={7} title="Establish Contact" subtitle="COMMUNICATION" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Form Column */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 flex flex-col"
        >
          <SpotlightCard className="p-6 md:p-8 flex flex-col justify-between flex-grow border border-cyber-border">
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <h3 className="font-cyber font-bold text-sm tracking-widest text-slate-300 uppercase pb-2 border-b border-slate-900 mb-4">
                Transmission Terminal
              </h3>

              {/* Name & Email Group */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-cyber text-slate-500 uppercase tracking-widest">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-cyber-neonCyan/60 transition-colors"
                    placeholder="Enter name"
                  />
                  {errors.name && (
                    <span className="text-[10px] text-rose-400 flex items-center">
                      <AlertTriangle className="w-3 h-3 mr-1" /> {errors.name}
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-cyber text-slate-500 uppercase tracking-widest">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-cyber-neonCyan/60 transition-colors"
                    placeholder="name@domain.com"
                  />
                  {errors.email && (
                    <span className="text-[10px] text-rose-400 flex items-center">
                      <AlertTriangle className="w-3 h-3 mr-1" /> {errors.email}
                    </span>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-cyber text-slate-500 uppercase tracking-widest">
                  Subject Buffer
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-cyber-neonCyan/60 transition-colors"
                  placeholder="Inquiry subject"
                />
                {errors.subject && (
                  <span className="text-[10px] text-rose-400 flex items-center">
                    <AlertTriangle className="w-3 h-3 mr-1" /> {errors.subject}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-cyber text-slate-500 uppercase tracking-widest">
                  Message Payload
                </label>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-cyber-neonCyan/60 transition-colors resize-none"
                  placeholder="Type message here..."
                />
                {errors.message && (
                  <span className="text-[10px] text-rose-400 flex items-center">
                    <AlertTriangle className="w-3 h-3 mr-1" /> {errors.message}
                  </span>
                )}
              </div>

              {/* Actions & Submit */}
              <div className="pt-4 flex items-center justify-between">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-gradient-to-r from-cyber-neonCyan to-cyber-neonBlue text-cyber-dark font-cyber font-bold tracking-wider text-xs uppercase rounded-lg hover:shadow-neon-cyan hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center space-x-2 disabled:opacity-50 interactive-hover"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'TRANSMITTING...' : 'SEND PAYLOAD'}</span>
                </button>
              </div>

              {/* Status Message overlays */}
              {submitSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-3 bg-emerald-950/40 border border-emerald-500/30 rounded-lg flex items-center text-xs text-emerald-400 font-mono"
                >
                  <Terminal className="w-4 h-4 mr-2" />
                  <span>SUCCESS: Message sent. Connection handshake complete.</span>
                </motion.div>
              )}
            </form>
          </SpotlightCard>
        </motion.div>

        {/* Right Info Column */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:col-span-5 flex flex-col h-full"
        >
          <SpotlightCard className="p-6 md:p-8 flex flex-col justify-between flex-grow border border-cyber-border">
            <div className="space-y-6 text-left">
              <h3 className="font-cyber font-bold text-sm tracking-widest text-slate-300 uppercase pb-2 border-b border-slate-900 mb-4">
                Node Connections
              </h3>
              
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                Looking to recruit a driven Full Stack / ML developer for internships, junior engineering roles, or project collaborations? Execute a connection handshake via social channels or drop a direct terminal transmission.
              </p>

              {/* Social Channels Link List */}
              <div className="space-y-3 pt-4">
                {socialLinks.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-between p-3.5 bg-slate-950/60 border border-slate-900 hover:border-slate-800 rounded-lg group transition-all duration-300 interactive-hover`}
                  >
                    <div className="flex items-center space-x-3 text-slate-300">
                      <div className={`p-2 border border-slate-800 group-hover:border-transparent bg-slate-900 rounded-lg group-hover:bg-slate-900 transition-all duration-300`}>
                        {social.icon}
                      </div>
                      <span className="text-xs font-cyber tracking-wider uppercase font-semibold text-slate-300 group-hover:text-slate-100 transition-colors">
                        {social.name}
                      </span>
                    </div>
                    <span className="text-[10px] font-cyber text-slate-500 group-hover:text-cyber-neonCyan transition-colors">
                      CONNECT ▶
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Micro details footer indicator */}
            <div className="mt-8 pt-4 border-t border-slate-900 flex justify-between items-center text-[10px] font-cyber text-slate-500">
              <span>LATENCY: ~24MS</span>
              <span>ZONE: IN_EAST</span>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
