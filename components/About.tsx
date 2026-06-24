"use client";

import { motion } from 'framer-motion';
import { FileDown, Eye, Code2, Award, History, Sparkles } from 'lucide-react';

export default function About() {
  const stats = [
    { label: "TOTAL PROJECTS", value: "14", desc: "Innovative security solutions crafted", icon: Code2 },
    { label: "CERTIFICATES", value: "8", desc: "Professional skills validated", icon: Award },
    { label: "YEARS OF EXPERIENCE", value: "2+", desc: "Continuous learning journey", icon: History }
  ];

  return (
    <section id="about" className="py-32 px-6 relative overflow-hidden bg-[#050505]">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-red-600/5 blur-[120px] rounded-full pointer-events-none opacity-50" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center mb-24 text-center">
           <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-5xl md:text-7xl font-heading font-black tracking-tighter mb-4 text-white"
           >
             About <span className="text-red-600">Me</span>
           </motion.h2>
         
        </div>

        <div className="grid lg:grid-cols-1 gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl"
          >
            <h3 className="text-3xl md:text-5xl font-heading font-bold mb-6 text-white leading-tight">
              Hello, I'm <br />
              <span className="text-red-600">Muhammad Azka Darmawan</span>
            </h3>
            
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Saya adalah mahasiswa <span className="text-white font-medium">Teknologi Informasi</span> yang berfokus pada 
              pengembangan <span className="text-white font-medium">Cybersecurity</span>. Saya berfokus pada penciptaan 
              pengalaman digital yang aman dan selalu berupaya memberikan solusi terbaik dalam setiap proyek yang saya kerjakan.
            </p>

            {/* Quote Box */}
            <div className="border-l-4 border-red-600 bg-red-600/5 p-6 rounded-r-2xl mb-10 backdrop-blur-sm">
              <p className="text-red-400 italic font-medium italic">
                "Leveraging security as a professional standard, not just an afterthought."
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mb-20">
              <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-3 transition-all shadow-lg shadow-red-600/20">
                <FileDown size={20} />
                Download CV
              </button>
              <a href="#projects" className="border border-white/10 hover:bg-white/5 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-3 transition-all">
                <Eye size={20} />
                View Projects
              </a>
            </div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-10 rounded-[32px] group relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="w-14 h-14 bg-red-600/10 rounded-2xl flex items-center justify-center border border-red-600/20 group-hover:scale-110 transition-transform">
                  <stat.icon className="text-red-500" size={28} />
                </div>
                <span className="text-5xl font-heading font-black text-white">{stat.value}</span>
              </div>
              
              <h4 className="text-xs font-black tracking-[0.2em] text-gray-500 uppercase mb-2">{stat.label}</h4>
              <p className="text-gray-400 text-sm font-light">{stat.desc}</p>
              
              {/* Decorative arrow icon similar to screenshot */}
              <div className="absolute bottom-6 right-8 opacity-20 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-red-500"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
