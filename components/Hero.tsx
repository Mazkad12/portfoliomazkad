"use client";

import { motion } from 'framer-motion';
import { ChevronRight, Mail, GraduationCap, Shield, Lock, Search } from 'lucide-react';
import { BorderBeam } from './magicui/border-beam';

const GithubIcon = ({ size = 20, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const LinkedinIcon = ({ size = 20, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

export default function Hero() {
  return (
    <section id="hero" className="pt-32 pb-20 px-6 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Column: ID Badge Photo */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative flex justify-center lg:justify-start pt-12"
        >
          <div className="relative group animate-float">
            {/* Minimal Lanyard Clip */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-10 bg-gradient-to-b from-zinc-700 to-zinc-900 rounded-t-lg z-20 shadow-xl border-t border-x border-white/10">
               <div className="absolute top-2 left-1/2 -translate-x-1/2 w-6 h-2 bg-zinc-950 rounded-full" />
            </div>

            {/* Subtle Aura */}
            <div className="absolute inset-0 bg-red-600/5 blur-[120px] rounded-full scale-150" />
            
            {/* Premium ID Card */}
            <div className="relative w-80 h-[480px] sm:w-[380px] sm:h-[520px] bg-[#121212]/80 backdrop-blur-3xl rounded-[24px] border border-white/10 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] group-hover:border-red-600/20 transition-all duration-700">
              <BorderBeam size={300} duration={20} colorFrom="#ffffff" colorTo="#333333" />
              
              {/* Card Texture Overlay */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
              
              {/* Status Header */}
              <div className="h-16 flex items-center px-8 justify-between border-b border-white/5 bg-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                  <span className="text-[10px] font-bold text-gray-400 tracking-[0.3em] uppercase">ID Acces</span>
                </div>
                <span className="text-[10px] font-mono text-gray-600">VERIFIED 2026</span>
              </div>

              {/* Photo Area */}
              <div className="p-8">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-inner bg-zinc-900">
                  <img 
                    src="/profile.jpg" 
                    alt="Muhammad Azka Darmawan" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1.5s] ease-out group-hover:scale-105"
                  />
                  {/* Subtle Holographic Shine */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[2s] ease-in-out" />
                </div>
              </div>

              {/* Identity Info */}
              <div className="px-10 space-y-6">
                <div>
                  <label className="text-[9px] text-gray-500 uppercase font-bold tracking-[0.2em] block mb-2">Authenticated Subject</label>
                  <h3 className="text-white font-heading font-semibold text-2xl tracking-tight">Azka Darmawan</h3>
                </div>
                
                <div className="flex justify-between items-end pb-8">
                  <div>
                    <label className="text-[9px] text-gray-500 uppercase font-bold tracking-[0.2em] block mb-1">Access Level</label>
                    <p className="text-red-500 font-bold tracking-[0.2em] text-[10px]">TI - TELKOM UNIVERSITY</p>
                  </div>
                  
                  {/* Minimal Scan Code */}
                  <div className="flex gap-1 h-8 items-end opacity-40">
                    {[3, 1, 4, 2, 5, 2, 4, 1, 3, 4].map((h, i) => (
                      <div key={i} className="w-[1.5px] bg-white rounded-full" style={{ height: `${h * 20}%` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Hero Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          
          <h1 className="text-6xl md:text-8xl font-heading font-light leading-[1.1] tracking-tight">
            <span className="font-semibold text-white">Cyber Security </span>
            <span className="text-red-600 font-bold italic">Enthusiast.</span>
          </h1>

          <p className="mt-8 text-gray-300 text-lg leading-relaxed max-w-xl">
            Crafting secure digital experiences through advanced penetration testing 
            and robust software architecture. Dedicated to the future of cybersecurity.
          </p>

          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-gray-500 text-xs font-medium uppercase tracking-widest">
             <span className="flex items-center gap-2"><Shield size={14} className="text-red-600/50" /> Pentesting</span>
             <span className="flex items-center gap-2"><Search size={14} className="text-red-600/50" /> OSINT</span>
             <span className="flex items-center gap-2"><Lock size={14} className="text-red-600/50" /> Web Sec</span>
          </div>

          {/* Elegant CTA Section */}
          <div className="mt-12 flex flex-wrap items-center gap-8">
            <button className="bg-white text-black hover:bg-red-600 hover:text-white px-10 py-4 rounded-full font-bold transition-all duration-300 shadow-xl shadow-white/5">
              Explore Projects
            </button>
            <button className="text-white font-bold flex items-center gap-2 group hover:text-red-500 transition-colors">
              Contact Me
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Academic Info Refined */}
          <div className="mt-16 pt-10 border-t border-white/5">
            <div className="flex items-center gap-5 group/uni">
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover/uni:border-red-600/30 transition-all duration-500">
                <GraduationCap className="text-gray-400 group-hover/uni:text-red-500 transition-colors" size={28} />
              </div>
              <div>
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Affiliation</p>
                <p className="text-white font-medium text-lg leading-tight">
                  IT Student at <span className="text-red-500 font-semibold italic">Telkom University</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
