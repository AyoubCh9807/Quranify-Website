'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Code2, Cpu, Database, Music, Layout, Type } from 'lucide-react';

const techItems = [
  { name: "Flutter", icon: Code2, desc: "UI Framework" },
  { name: "Flame", icon: Cpu, desc: "Game Engine" },
  { name: "Hive", icon: Database, desc: "Local Storage (Soon)" },
  { name: "Audioplayers", icon: Music, desc: "Audio Engine (Soon)" },
  { name: "Jakarta Sans", icon: Type, desc: "Modern Typography" },
  { name: "Amiri Quran", icon: Layout, desc: "Spiritual Font" },
];

export function TechStack() {
  return (
    <section className="py-24 bg-red-950/50 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-2 font-lexend">Built with Modern Tech</h2>
          <p className="text-red-100/40">Powering a seamless spiritual experience with Flutter.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {techItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -5 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-red-600/20 transition-all border border-white/5 group-hover:border-red-500/30">
                <item.icon className="w-8 h-8 text-red-400 group-hover:text-red-500 transition-colors" />
              </div>
              <h3 className="text-white font-bold text-sm mb-1 font-lexend">{item.name}</h3>
              <p className="text-red-100/30 text-xs">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
