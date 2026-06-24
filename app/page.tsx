"use client";

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Background from '../components/Background';

export default function App() {
  return (
    <main className="min-h-screen bg-[#0d0208] text-gray-100 relative selection:bg-red-600 selection:text-white">
      <Background />
      <Navbar />
      
      <div className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        
        {/* Footer */}
        <footer className="py-20 border-t border-red-900/10 text-center">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-8">
              <h2 className="text-2xl font-bold tracking-tighter">
                MUHAMMAD <span className="text-red-600">AZKA</span> DARMAWAN
              </h2>
              <p className="text-gray-500 text-sm mt-2">© 2026 • Built with Precision & Security</p>
            </div>
            <div className="flex justify-center gap-8 text-gray-500 text-xs font-bold uppercase tracking-[0.2em]">
              <a href="#hero" className="hover:text-red-500 transition-colors">Home</a>
              <a href="#skills" className="hover:text-red-500 transition-colors">Skills</a>
              <a href="#projects" className="hover:text-red-500 transition-colors">Projects</a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}