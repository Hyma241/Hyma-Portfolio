import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const [isTouchDevice, setIsTouchDevice] = useState(true);
  const [hovered, setHovered] = useState(false);
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);

  useEffect(() => {
    // Detect touch device
    const checkTouch = () => {
      setIsTouchDevice(
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        navigator.msMaxTouchPoints > 0
      );
    };
    checkTouch();

    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      return;
    }

    const onMouseMove = (e) => {
      const { clientX, clientY } = e;
      
      // Instantly position the small dot
      if (cursorDotRef.current) {
        gsap.set(cursorDotRef.current, { x: clientX, y: clientY });
      }

      // Smoothly animate the outer ring with GSAP
      if (cursorRingRef.current) {
        gsap.to(cursorRingRef.current, {
          x: clientX,
          y: clientY,
          duration: 0.15,
          ease: 'power2.out',
        });
      }
    };

    // Listeners for hover scale
    const handleMouseOver = (e) => {
      const target = e.target;
      const isClickable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('button') || 
        target.closest('a') || 
        target.closest('.interactive-hover') ||
        target.classList.contains('cursor-pointer');

      if (isClickable) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  useEffect(() => {
    if (isTouchDevice) return;

    if (hovered) {
      gsap.to(cursorRingRef.current, {
        scale: 1.8,
        borderColor: '#00f0ff',
        backgroundColor: 'rgba(0, 240, 255, 0.1)',
        boxShadow: '0 0 15px rgba(0, 240, 255, 0.6)',
        duration: 0.2,
      });
      gsap.to(cursorDotRef.current, {
        scale: 0.5,
        backgroundColor: '#bd00ff',
        duration: 0.2,
      });
    } else {
      gsap.to(cursorRingRef.current, {
        scale: 1,
        borderColor: 'rgba(189, 0, 255, 0.4)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        boxShadow: 'none',
        duration: 0.2,
      });
      gsap.to(cursorDotRef.current, {
        scale: 1,
        backgroundColor: '#00f0ff',
        duration: 0.2,
      });
    }
  }, [hovered, isTouchDevice]);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Small central tracking dot */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 bg-cyber-neonCyan rounded-full z-[9999] pointer-events-none transition-transform"
      />
      {/* Smoothly lagging outer circular glow ring */}
      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 w-8 h-8 -ml-4 -mt-4 border border-cyber-neonPurple/40 rounded-full z-[9998] pointer-events-none transition-transform flex items-center justify-center"
      />
    </>
  );
}
