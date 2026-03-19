'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { motion } from 'motion/react';
import { Info, Target, Heart, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-red-950">
      <Navbar />

      <div className="pt-32 pb-24 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl lg:text-7xl font-black text-white mb-8 tracking-tighter font-lexend">
            About <span className="text-yellow-400">Quranify</span>
          </h1>

          <p className="text-xl text-red-100/70 leading-relaxed mb-16">
            Quranify is a modern educational platform born from the desire to merge cutting-edge AI technology with spiritual enrichment.
            Our mission is to make Quranic learning engaging, accessible, and visually stunning for a new generation of believers.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-24">
            <motion.div
              whileHover={{ y: -10 }}
              className="p-8 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors group"
            >
              <div className="w-12 h-12 bg-red-600/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Target className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-lexend">Our Vision</h3>
              <p className="text-red-100/60 leading-relaxed">
                To become the premier destination for interactive Quranic studies, utilizing gamification and AI to foster a lifelong, deep connection with the Divine Revelation.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="p-8 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors group"
            >
              <div className="w-12 h-12 bg-yellow-400/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Heart className="w-6 h-6 text-yellow-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-lexend">Our Values</h3>
              <p className="text-red-100/60 leading-relaxed">
                We are committed to spiritual integrity, design excellence, and community-driven development. Every pixel is crafted with respect for Quranic sanctity.
              </p>
            </motion.div>
          </div>

          <div className="bg-white/5 rounded-[3rem] p-12 border border-white/10 text-center">
            <Users className="w-16 h-16 text-red-400 mx-auto mb-8" />
            <h2 className="text-3xl font-bold text-white mb-6 font-lexend">Open Source for the Ummah</h2>
            <p className="text-lg text-red-100/60 max-w-2xl mx-auto leading-relaxed">
              Quranify is an open-source initiative developed by the community. We believe in the power of collaborative technical efforts to serve the global Muslim community.
            </p>
          </div>
        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
