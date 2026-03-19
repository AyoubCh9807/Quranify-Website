'use client';

import React from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { Github, Instagram, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-red-950 py-24 border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-8">
              <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-600/20 overflow-hidden">
                <img src="/logo.png" alt="Quranify Logo" className="w-full h-full object-cover" />
              </div>
              <span className="text-2xl font-black tracking-tighter text-white font-lexend">Quranify</span>
            </Link>
            <p className="text-xl text-red-100/60 leading-relaxed max-w-md mb-8">
              Master your Quranic knowledge through engaging game modes and a beautiful, responsive user interface. Built with ❤️ by AyoubCh9807.
            </p>
            <div className="flex items-center gap-4">
              {[
                { icon: Github, href: "https://github.com/AyoubCh9807/Quranify" },
                { icon: Instagram, href: "https://www.instagram.com/ayoubchemingui_/" },
                { icon: Mail, href: "mailto:ayoubcheminguia0@gmail.com" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/5 hover:bg-white/10 rounded-xl flex items-center justify-center text-white/50 hover:text-white transition-all border border-white/5"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-8 uppercase tracking-widest font-lexend">Documentation</h4>
            <ul className="space-y-4 text-red-100/60 font-lexend">
              <li><Link href="/architecture" className="hover:text-yellow-400 transition-colors">Architecture</Link></li>
              <li><Link href="/contributing" className="hover:text-yellow-400 transition-colors">Contributing</Link></li>
              <li><Link href="/changelog" className="hover:text-yellow-400 transition-colors">Changelog</Link></li>
              <li><Link href="/roadmap" className="hover:text-yellow-400 transition-colors">Roadmap</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-8 uppercase tracking-widest font-lexend">Legal</h4>
            <ul className="space-y-4 text-red-100/60 font-lexend">
              <li><Link href="/privacy" className="hover:text-yellow-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-yellow-400 transition-colors">Terms of Service</Link></li>
              <li><Link href="/license" className="hover:text-yellow-400 transition-colors">License</Link></li>
              <li><Link href="/contact" className="hover:text-yellow-400 transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-red-100/40 text-sm">
            © 2026 Quranify. Distributed under the MIT License. Built with Flutter & Flame.
          </p>
          <div className="flex items-center gap-8 text-sm text-red-100/40 font-lexend">
            <Link href="/privacy" className="hover:text-yellow-400 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-yellow-400 transition-colors">Terms</Link>
            <Link href="/contact" className="hover:text-yellow-400 transition-colors">Contact</Link>
          </div>
        </div>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_100%,rgba(220,38,38,0.05),transparent_60%)]" />
    </footer>
  );
}
