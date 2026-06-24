"use client";

import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-6"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center bg-[#0d0d0d]/40 backdrop-blur-md border border-white/5 px-8 py-4 rounded-full shadow-2xl">
        <div className="text-xl font-heading font-black tracking-tighter">
          M4.zkad<span className="text-red-600">.</span>
        </div>
        
        <div className="hidden md:flex gap-10">
          {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500 hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <button className="hidden md:block bg-white text-black text-[10px] font-black uppercase tracking-widest px-6 py-2.5 rounded-full hover:bg-red-600 hover:text-white transition-all">
          Hire Me
        </button>
      </div>
    </motion.nav>
  );
}
