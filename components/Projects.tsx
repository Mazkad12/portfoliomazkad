"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Terminal, Shield, Award, Box } from 'lucide-react';

const GithubIcon = ({ size = 16, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const projects = [
  {
    id: 1,
    title: "Web Vulnerability Scanner",
    category: "project",
    description: "Automated security tool to detect common web vulnerabilities like XSS and SQL injection.",
    tags: ["Python", "Pentest"],
    icon: Shield
  },
  {
    id: 2,
    title: "Junior Cybersecurity Associate",
    category: "certificate",
    description: "Professional certification validating foundational security principles and defensive techniques.",
    tags: ["Cisco", "Security"],
    icon: Award
  },
  {
    id: 3,
    title: "Network Toolkit",
    category: "tools",
    description: "A collection of custom scripts for network discovery and packet analysis.",
    tags: ["Bash", "Nmap"],
    icon: Box
  }
];

const categories = ['all', 'project', 'certificate', 'tools'];

export default function Projects() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredProjects = activeTab === 'all'
    ? projects
    : projects.filter(p => p.category === activeTab);

  return (
    <section id="projects" className="py-32 px-6 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="text-5xl md:text-6xl font-heading font-light tracking-tighter mb-4 italic">
              My <span className="text-red-600 font-bold">Work</span>
            </h2>
            <div className="w-16 h-0.5 bg-red-600/30"></div>
          </div>
          
          <div className="flex bg-white/5 p-1.5 rounded-full border border-white/5 backdrop-blur-xl">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${
                  activeTab === cat ? 'bg-white text-black shadow-xl shadow-white/5' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group glass glass-hover rounded-[32px] overflow-hidden transition-all duration-500 p-8 flex flex-col"
              >
                <div className="mb-8 flex justify-between items-start">
                   <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-red-600/30 transition-all">
                      <project.icon className="text-gray-500 group-hover:text-red-500 transition-colors" size={24} />
                   </div>
                   <div className="text-[10px] font-bold uppercase tracking-widest text-gray-600 group-hover:text-red-600/50 transition-colors">
                      {project.category}
                   </div>
                </div>

                <h3 className="text-2xl font-heading font-semibold mb-4 tracking-tight group-hover:text-red-500 transition-colors">{project.title}</h3>
                <p className="text-gray-500 text-sm mb-8 leading-relaxed font-light">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-10 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[9px] font-bold tracking-[0.1em] px-3 py-1.5 bg-white/5 text-gray-500 rounded-full border border-white/5 uppercase">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-6 border-t border-white/5">
                  <a href="#" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest hover:text-red-500 transition-colors">
                    <GithubIcon size={16} /> Source
                  </a>
                  <a href="#" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-red-500 hover:text-white transition-colors">
                    Preview <ExternalLink size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
