import { useRef } from 'react';

export default function SpotlightCard({ children, className = "", style = {}, onClick }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      style={style}
      className={`spotlight-card glass-card neo-glow-border rounded-xl transition-all duration-300 relative group overflow-hidden ${className}`}
    >
      {/* Dynamic Background Glow Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyber-neonCyan/0 via-cyber-neonPurple/0 to-cyber-neonPink/0 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 pointer-events-none z-0" />
      
      {/* Inner Card Content Wrapper */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
}
