'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PageHeader } from '@/components/PageHeader';
import { motion } from 'motion/react';
import { Layers, Cpu, Layout, Heart } from 'lucide-react';

export default function ArchitecturePage() {
  return (
    <main className="min-h-screen bg-red-950">
      <Navbar />
      <PageHeader
        title="App"
        highlight="Architecture"
        description="A deep dive into the technical stack and architectural design powering the Quranify mobile app."
      />

      <div className="pb-24 container mx-auto px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, backgroundColor: "rgba(255,255,255,0.08)" }}
            className="p-8 bg-white/5 rounded-3xl border border-white/10 transition-colors group"
          >
            <Layers className="w-10 h-10 text-red-500 mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold text-white mb-4 font-lexend">Flutter Ecosystem</h3>
            <p className="text-red-100/60 leading-relaxed font-jakarta">
              Built using Flutter for a high-performance, natively compiled experience across mobile, web, and desktop from a single codebase.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -10, backgroundColor: "rgba(255,255,255,0.08)" }}
            className="p-8 bg-white/5 rounded-3xl border border-white/10 transition-colors group"
          >
            <Cpu className="w-10 h-10 text-yellow-400 mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold text-white mb-4 font-lexend">State Management</h3>
            <p className="text-red-100/60 leading-relaxed font-jakarta">
              Efficiently managing application state using Flutter's built-in tools, ensuring a responsive and predictable user interface.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -10, backgroundColor: "rgba(255,255,255,0.08)" }}
            className="p-8 bg-white/5 rounded-3xl border border-white/10 transition-colors group"
          >
            <Layout className="w-10 h-10 text-red-500 mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold text-white mb-4 font-lexend">Flame Engine</h3>
            <p className="text-red-100/60 leading-relaxed font-jakarta">
              Utilizing the Flame game engine for sophisticated interactive components and smooth gameplay mechanics across various modes.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -10, backgroundColor: "rgba(255,255,255,0.08)" }}
            className="p-8 bg-white/5 rounded-3xl border border-white/10 transition-colors group"
          >
            <Heart className="w-10 h-10 text-yellow-400 mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold text-white mb-4 font-lexend">Responsive UI</h3>
            <p className="text-red-100/60 leading-relaxed font-jakarta">
              A bespoke design system crafted with a focus on spiritual clarity, ensuring the Divine words are always beautifully presented.
            </p>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
