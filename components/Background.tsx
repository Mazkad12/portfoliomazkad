"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Background() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#0d0208]">
      {/* Dynamic Mouse Glow */}
      <motion.div
        className="absolute w-[800px] h-[800px] bg-red-900/10 rounded-full blur-[120px]"
        animate={{
          x: mousePosition.x - 400,
          y: mousePosition.y - 400,
        }}
        transition={{ type: "spring", damping: 50, stiffness: 30 }}
      />

      {/* Grid with perspective */}
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e6000012_1px,transparent_1px),linear-gradient(to_bottom,#e6000012_1px,transparent_1px)] bg-[size:60px_60px]"></div>
      </div>

      {/* Animated Beams */}
      <div className="absolute inset-0">
        <motion.div 
          initial={{ top: "-10%", left: "10%" }}
          animate={{ top: "110%", left: "90%" }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute w-[1px] h-[200px] bg-gradient-to-b from-transparent via-red-600 to-transparent opacity-20 rotate-[35deg]"
        />
        <motion.div 
          initial={{ top: "-10%", left: "80%" }}
          animate={{ top: "110%", left: "20%" }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear", delay: 2 }}
          className="absolute w-[1px] h-[200px] bg-gradient-to-b from-transparent via-red-600 to-transparent opacity-20 rotate-[-35deg]"
        />
      </div>

      {/* Scanning Line Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[size:100%_4px,3px_100%] z-50 opacity-[0.05]"></div>
      
      {/* Noise Overlay */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
    </div>
  );
}
