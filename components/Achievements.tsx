"use client";

import { motion } from 'framer-motion';
import { Award, Flag, Target, Trophy } from 'lucide-react';

const achievements = [
  { icon: Trophy, label: "Top 1% CTF Player", value: "500+", color: "text-yellow-400", bg: "bg-yellow-400/10" },
  { icon: Target, label: "Vulnerabilities Found", value: "150+", color: "text-red-400", bg: "bg-red-400/10" },
  { icon: Award, label: "Bug Bounties", value: "25+", color: "text-blue-400", bg: "bg-blue-400/10" },
  { icon: Flag, label: "CTF Wins", value: "30+", color: "text-green-400", bg: "bg-green-400/10" }
];

export default function Achievements() {
  return (
    <section className="py-12 border-y border-red-900/10 bg-[#0d0208]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {achievements.map((item, index) => (
            <motion.div 
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className={`p-4 rounded-2xl ${item.bg} mb-4 group-hover:scale-110 transition-transform`}>
                <item.icon className={item.color} size={32} />
              </div>
              <span className="text-3xl font-black mb-1">{item.value}</span>
              <span className="text-gray-500 text-[10px] uppercase tracking-widest font-bold">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
