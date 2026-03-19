'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, useSpring, useTransform } from 'motion/react';
import { Users, BookOpen, CheckCircle2, Star } from 'lucide-react';

interface CounterProps {
  value: number;
  label: string;
  suffix?: string;
  delay?: number;
  icon: React.ElementType;
}

function Counter({ value, label, suffix = "", delay = 0, icon: Icon }: CounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const spring = useSpring(0, { stiffness: 100, damping: 30 });
  const display = useTransform(spring, (current) => Math.floor(current).toLocaleString());

  useEffect(() => {
    if (isInView) {
      setTimeout(() => {
        spring.set(value);
      }, delay * 1000);
    }
  }, [isInView, value, spring, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ y: -10 }}
      className="text-center p-8 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-all group relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Icon className="w-8 h-8 md:w-12 md:h-12 text-white" />
      </div>
      <div className="text-3xl md:text-5xl font-black text-white mb-2 font-lexend flex items-center justify-center gap-1 group-hover:scale-110 transition-transform">
        <motion.span>{display}</motion.span>
        <span className="text-yellow-400">{suffix}</span>
      </div>
      <p className="text-red-100/40 uppercase tracking-widest text-[8px] md:text-[10px] font-black font-lexend">{label}</p>
    </motion.div>
  );
}

export function StatsCounter() {
  return (
    <section className="py-24 bg-red-950 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <Counter value={10000} label="Active Users" suffix="+" icon={Users} />
          <Counter value={114} label="Surahs Mastered" delay={0.1} icon={BookOpen} />
          <Counter value={500000} label="Verses Completed" suffix="+" delay={0.2} icon={CheckCircle2} />
          <Counter value={4.9} label="User Rating" suffix="★" delay={0.3} icon={Star} />
        </div>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-red-600/5 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
}
