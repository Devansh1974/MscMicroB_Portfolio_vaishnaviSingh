import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const MicrobeCursor = () => {
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if device is mobile to prevent excessive DOM updates
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const updateMousePosition = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener('mousemove', updateMousePosition);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  if (isMobile) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Primary microbe */}
      <motion.div
        className="absolute w-8 h-8 rounded-full border-2 border-teal-400/50 bg-teal-100/30 backdrop-blur-sm flex items-center justify-center"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
        }}
        transition={{
          type: 'spring',
          damping: 25,
          stiffness: 150,
          mass: 0.5,
        }}
      >
        <div className="w-2 h-2 rounded-full bg-teal-500"></div>
      </motion.div>

      {/* Secondary trailing microbe */}
      <motion.div
        className="absolute w-5 h-5 rounded-full border border-blue-400/50 bg-blue-100/30"
        animate={{
          x: mousePosition.x + 15,
          y: mousePosition.y + 15,
        }}
        transition={{
          type: 'spring',
          damping: 20,
          stiffness: 100,
          mass: 0.8,
        }}
      />

      {/* Tertiary small trailing microbe */}
      <motion.div
        className="absolute w-3 h-3 rounded-full bg-indigo-300/60"
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y + 5,
        }}
        transition={{
          type: 'spring',
          damping: 15,
          stiffness: 80,
          mass: 1.2,
        }}
      />
    </div>
  );
};

export default MicrobeCursor;
