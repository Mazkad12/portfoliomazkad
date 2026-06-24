"use client";

import { motion } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';

const GithubIcon = ({ size = 20, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const LinkedinIcon = ({ size = 20, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

export default function Contact() {
  return (
    <section id="contact" className="py-40 px-6 relative overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-6xl md:text-7xl font-heading font-light tracking-tighter mb-8">
            Let's <span className="text-red-600 font-bold italic">Connect</span>
          </h2>
          <p className="text-gray-500 text-lg mb-16 max-w-xl mx-auto font-light">
            I'm currently available for freelance work and new opportunities in the cybersecurity space.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-20">
            <a href="https://github.com/Mazkad12" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-white/5 border border-white/5 px-10 py-5 rounded-full hover:border-red-600/30 hover:bg-white/10 transition-all duration-300 font-bold group">
              <GithubIcon size={22} className="group-hover:text-red-500 transition-colors" />
              <span className="text-[11px] uppercase tracking-widest">GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/azka-darmawan/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-white/5 border border-white/5 px-10 py-5 rounded-full hover:border-red-600/30 hover:bg-white/10 transition-all duration-300 font-bold group">
              <LinkedinIcon size={22} className="group-hover:text-red-500 transition-colors" />
              <span className="text-[11px] uppercase tracking-widest">LinkedIn</span>
            </a>
            <a href="mailto:azka.darmawan@example.com" className="flex items-center gap-4 bg-white text-black px-10 py-5 rounded-full hover:bg-red-600 hover:text-white transition-all duration-300 font-bold group">
              <Mail size={22} />
              <span className="text-[11px] uppercase tracking-widest">Email Me</span>
            </a>
          </div>

          {/* Premium Dark Map Visual */}
          <div className="mt-16 flex flex-col items-center">
            <div className="relative w-full max-w-2xl h-64 rounded-[32px] overflow-hidden border border-white/5 shadow-2xl group">
              {/* Google Maps Embed with Dark Filter */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126748.56347862248!2d107.57311640625!3d-6.9034443!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e63982548773%3A0x6a03975543c68383!2sBandung%2C%20Bandung%20City%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1714320000000!5m2!1sen!2sid" 
                className="w-full h-full grayscale invert-[0.9] contrast-[1.2] brightness-[0.6] opacity-60 group-hover:opacity-80 transition-opacity duration-700"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>

              {/* Overlay Gradient for seamless integration */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black via-transparent to-black opacity-60" />
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black via-transparent to-black opacity-60" />

              {/* Pulse Marker for Bandung */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <span className="relative flex h-10 w-10">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-40"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-red-600 shadow-[0_0_20px_rgba(220,38,38,1)]"></span>
                </span>
              </div>
              
              {/* Map Label */}
              <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-black/80 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
                 <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">base in Bandung</span>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 bg-white/5 px-6 py-3 rounded-full border border-white/5 backdrop-blur-md">
               <MapPin size={14} className="text-red-500" />
               <span className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.3em]">West Java, Indonesia</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
