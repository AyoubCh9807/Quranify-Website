'use client';

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import Link from 'next/link';
import { Search, Menu, Play, Download, X } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300 ${scrolled || isOpen ? 'bg-red-950/90 backdrop-blur-xl border-b border-white/10 py-3' : 'bg-transparent py-5'
        }`}
    >
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-400 origin-left"
        style={{ scaleX }}
      />
      <Link href="/" className="flex items-center gap-2 group relative z-50" onClick={() => setIsOpen(false)}>
        <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-600/20 group-hover:rotate-12 transition-transform overflow-hidden">
          <img src="/logo.png" alt="Quranify Logo" className="w-full h-full object-cover" />
        </div>
        <span className="text-2xl font-black tracking-tighter text-white font-lexend group-hover:text-yellow-400 transition-colors">Quranify</span>
      </Link>

      <div className="hidden md:flex items-center gap-8 text-sm font-bold text-white/70 uppercase tracking-widest font-lexend">
        <Link href="/#features" className="hover:text-yellow-400 transition-colors">Features</Link>
        <Link href="/about" className="hover:text-yellow-400 transition-colors">About</Link>
        <Link href="/architecture" className="hover:text-yellow-400 transition-colors">Tech</Link>
      </div>

      <div className="flex items-center gap-4 relative z-50">
        <a
          href="/app-arm64-v8a-release.apk"
          download
          className="hidden md:flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-red-950 px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-yellow-400/20 font-lexend hover:scale-105 active:scale-95"
        >
          <Download className="w-4 h-4" />
          Download
        </a>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-white/70 hover:text-white transition-colors"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={false}
        animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed inset-0 top-0 bg-red-950 z-40 md:hidden flex flex-col p-8 pt-32 gap-8"
      >
        <div className="flex flex-col gap-6 text-3xl font-black text-white uppercase tracking-wider font-lexend">
          <Link href="/#features" onClick={() => setIsOpen(false)} className="hover:text-yellow-400 transition-colors">Features</Link>
          <Link href="/about" onClick={() => setIsOpen(false)} className="hover:text-yellow-400 transition-colors">About</Link>
          <Link href="/architecture" onClick={() => setIsOpen(false)} className="hover:text-yellow-400 transition-colors">Tech</Link>
        </div>

        <div className="mt-auto pb-12">
          <a
            href="/app-arm64-v8a-release.apk"
            download
            className="flex items-center justify-center gap-3 bg-yellow-400 hover:bg-yellow-500 text-red-950 w-full py-6 rounded-[2rem] font-black text-xl transition-all shadow-xl shadow-yellow-400/20 font-lexend"
          >
            <Download className="w-6 h-6" />
            Download APK
          </a>
          <p className="text-center text-red-100/30 font-lexend text-[10px] mt-6 tracking-[0.3em] uppercase">Built for the Ummah</p>
        </div>
      </motion.div>
    </motion.nav>
  );
}
