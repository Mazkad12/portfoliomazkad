"use client";

import { motion } from 'framer-motion';
import { Shield, Code, Globe, Lock, Terminal, Zap, Bug, Cpu } from 'lucide-react';
import { BorderBeam } from './magicui/border-beam';
import { cn } from '@/lib/utils';

const Search = ({ size = 20, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
);

const skillCategories = [
  {
    title: "Penetration Tester",
    subtitle: "Focusing on offensive security and ethical hacking.",
    icon: Bug,
    color: "text-red-500",
    skills: [
      { name: "Kali Linux", icon: Terminal, desc: "Primary OS for security testing" },
      { name: "Nmap", icon: Search, desc: "Network discovery & security auditing" },
      { name: "Burp Suite", icon: Shield, desc: "Web application security testing" }
    ]
  },
  {
    title: "Web Development",
    subtitle: "Building modern, secure and high-performance applications.",
    icon: Code,
    color: "text-white",
    skills: [
      { name: "Frontend", icon: Globe, desc: "React, Next.js, TailwindCSS" },
      { name: "Backend", icon: Terminal, desc: "Node.js, Go, Python" },
      { name: "Architecture", icon: Cpu, desc: "REST APIs, Microservices" },
      { name: "Optimization", icon: Zap, desc: "Performance & Scalability" }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-6 relative bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-24 text-center">
          <h2 className="text-5xl md:text-7xl font-heading font-light tracking-tighter mb-6">
            Technical <span className="text-red-600 font-bold italic">Expertise</span>
          </h2>
          <p className="text-gray-500 max-w-2xl font-light">
            Specialized in bridging the gap between secure infrastructure and 
            high-performance software development.
          </p>
          <div className="w-16 h-px bg-red-600/30 mt-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {skillCategories.map((category, catIndex) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: catIndex * 0.2 }}
              className="glass p-12 rounded-[40px] relative overflow-hidden group"
            >
              <BorderBeam 
                size={250} 
                duration={12} 
                delay={catIndex * 2}
                colorFrom={category.color.includes('red') ? "#ff2d2d" : "#ffffff"}
                colorTo={category.color.includes('red') ? "#8b0000" : "#555555"}
              />
              {/* Category Header */}
              <div className="flex items-center gap-6 mb-12">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-red-600/30 transition-all duration-500">
                  <category.icon className={`${category.color} opacity-80`} size={32} />
                </div>
                <div>
                  <h3 className="text-3xl font-heading font-bold tracking-tight text-white">{category.title}</h3>
                  <p className="text-gray-500 text-sm font-light mt-1">{category.subtitle}</p>
                </div>
              </div>

              {/* Skills Grid within Category */}
              <div className="grid sm:grid-cols-2 gap-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + (skillIndex * 0.1) }}
                    className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-white/10 transition-all group/skill"
                  >
                    <div className="flex items-center gap-4 mb-3">
                      <skill.icon className="text-red-600/50 group-hover/skill:text-red-500 transition-colors" size={20} />
                      <h4 className="text-sm font-bold uppercase tracking-widest text-gray-300">{skill.name}</h4>
                    </div>
                    <p className="text-xs text-gray-500 font-light leading-relaxed">
                      {skill.desc}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Decorative Corner Background */}
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-red-600/5 blur-[100px] rounded-full group-hover:bg-red-600/10 transition-all duration-1000"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
