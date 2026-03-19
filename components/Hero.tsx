'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Play, Download, Star, Moon, Menu, Search, Gamepad2, Github } from 'lucide-react';

interface StarData {
  id: number;
  top: string;
  left: string;
  duration: number;
  x: number[];
  y: number[];
}

export function Hero() {
  const [stars] = useState<StarData[]>(() => {
    return [...Array(40)].map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      duration: Math.random() * 5 + 5,
      x: [Math.random() * 100 - 50, Math.random() * 100 - 50],
      y: [Math.random() * 100 - 50, Math.random() * 100 - 50]
    }));
  });

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-red-950">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900 via-red-950 to-black opacity-80" />
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.15),transparent_60%)]" />

      {/* Animated Stars/Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0.1, 0.4, 0.1],
              scale: [1, 1.5, 1],
              x: star.x,
              y: star.y
            }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute"
            style={{
              top: star.top,
              left: star.left,
            }}
          >
            <Star className="w-1.5 h-1.5 text-yellow-500 fill-yellow-500 blur-[1px]" />
          </motion.div>
        ))}

        {/* Floating Moons */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`moon-${i}`}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 10, 0],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute hidden lg:block"
            style={{
              top: `${20 + i * 25}%`,
              left: `${10 + i * 30}%`,
            }}
          >
            <Moon className="w-24 h-24 text-red-500 blur-xl" />
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center pt-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-red-600/20 border border-red-500/30 rounded-full text-red-400 text-sm font-semibold mb-6 font-lexend"
          >
            <Gamepad2 className="w-4 h-4 fill-red-400" />
            <span>Interactive Quran Learning Game</span>
          </motion.div>

          <h1 className="text-5xl lg:text-8xl font-black text-white leading-tight mb-6 tracking-tighter font-lexend">
            Master the <span className="text-yellow-400 italic">Quran</span> through Play.
          </h1>

          <p className="text-xl text-red-100/70 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-jakarta">
            Test your memory, complete the ayah, and finish the surah in this modern AI-powered experience. Beautifully designed for spiritual growth.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgb(220 38 38 / 0.4)" }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/AyoubCh9807/Quranify"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-red-600/30 group font-lexend"
            >
              <Github className="w-6 h-6 group-hover:scale-110 transition-transform" />
              View on GitHub
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
              whileTap={{ scale: 0.95 }}
              href="/app-arm64-v8a-release.apk"
              download
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/10 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all border border-white/10 backdrop-blur-sm font-lexend"
            >
              <Download className="w-6 h-6" />
              Download APK
            </motion.a>
          </div>

          <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex flex-col items-center lg:items-start group">
              <span className="text-2xl font-bold text-white group-hover:text-yellow-400 transition-colors">Open Source</span>
              <span className="text-xs text-red-200 uppercase tracking-widest font-semibold">Community Driven</span>
            </div>
            <div className="h-8 w-px bg-white/20" />
            <div className="flex flex-col items-center lg:items-start group">
              <span className="text-2xl font-bold text-white group-hover:text-yellow-400 transition-colors">Gemini AI</span>
              <span className="text-xs text-red-200 uppercase tracking-widest font-semibold">Artistically Inspired</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative group"
        >
          <div className="relative z-10 bg-gradient-to-br from-red-500 to-red-700 p-1 rounded-[3.5rem] shadow-[0_0_50px_-12px_rgba(220,38,38,0.5)] group-hover:shadow-[0_0_80px_-12px_rgba(220,38,38,0.7)] transition-all duration-700 max-w-[280px] lg:max-w-[320px] mx-auto">
            <div className="bg-red-950 rounded-[3.3rem] overflow-hidden aspect-[9/18.5] relative border-4 border-red-900/50">
              {/* Mock App Screen */}
              <div className="absolute inset-0 bg-red-950 p-6 flex flex-col gap-6">
                <div className="flex items-center justify-between opacity-80">
                  <Menu className="w-5 h-5 text-red-400" />
                  <div className="text-red-200 font-bold text-xs uppercase tracking-widest font-lexend">Quranify App</div>
                  <Search className="w-5 h-5 text-red-400" />
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-red-900/40 p-5 rounded-[2rem] border border-red-500/20 shadow-inner"
                >
                  <div className="text-yellow-400 text-[10px] font-black uppercase tracking-[0.2em] mb-3 font-lexend">Daily Challenge</div>
                  <p className="text-white text-2xl leading-relaxed font-amiri text-right" dir="rtl">
                    إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ
                  </p>
                  <div className="mt-4 flex justify-end">
                    <div className="h-1.5 w-16 bg-red-600/50 rounded-full overflow-hidden">
                      <motion.div
                        animate={{ x: ["-100%", "100%"] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="h-full w-full bg-yellow-400"
                      />
                    </div>
                  </div>
                </motion.div>

                <div className="flex-1 flex flex-col gap-3">
                  {[1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      whileHover={{ x: 5 }}
                      className="h-14 bg-white/5 rounded-2xl border border-white/5 flex items-center px-4 gap-4 hover:bg-white/10 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-xl bg-red-600/40 flex items-center justify-center text-xs font-black text-red-200">{i}</div>
                      <div className="flex-1 h-2 bg-white/10 rounded-full" />
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="h-16 bg-red-600 rounded-[1.5rem] flex items-center justify-center shadow-lg shadow-red-600/30 cursor-pointer"
                >
                  <Play className="w-6 h-6 fill-white text-white" />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Decorative Glows */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-yellow-400/20 blur-[100px] rounded-full animate-pulse" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-red-600/20 blur-[100px] rounded-full animate-pulse" />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-black text-white/20 font-lexend">Scroll Explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 border-2 border-white/20 rounded-full flex justify-center p-1"
        >
          <div className="w-1 h-1.5 bg-yellow-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
