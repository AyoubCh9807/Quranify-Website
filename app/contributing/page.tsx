'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PageHeader } from '@/components/PageHeader';
import { motion } from 'motion/react';
import { Github, Heart, MessageSquare, Code } from 'lucide-react';

export default function ContributingPage() {
  return (
    <main className="min-h-screen bg-red-950">
      <Navbar />
      <PageHeader
        title="Join the"
        highlight="Community"
        description="Quranify is open-source and we'd love for you to contribute. Here's how you can help."
      />

      <div className="pb-24 container mx-auto px-6">
        <div className="max-w-4xl mx-auto space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-8 bg-white/5 rounded-3xl border border-white/10 flex gap-6 items-start"
          >
            <Github className="w-10 h-10 text-red-400 shrink-0" />
            <div>
              <h3 className="text-2xl font-bold text-white mb-2 font-lexend">Code Contributions</h3>
              <p className="text-red-100/60 leading-relaxed">
                Check out our <a href="https://github.com/AyoubCh9807/Quranify" target="_blank" className="text-yellow-400 hover:underline">GitHub repository</a> for open issues and pull requests. Whether it&apos;s fixing a bug or adding a new feature, your help is appreciated.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="p-8 bg-white/5 rounded-3xl border border-white/10 flex gap-6 items-start"
          >
            <MessageSquare className="w-10 h-10 text-yellow-400 shrink-0" />
            <div>
              <h3 className="text-2xl font-bold text-white mb-2 font-lexend">Feedback & Suggestions</h3>
              <p className="text-red-100/60 leading-relaxed">
                Have an idea for a new game mode or a UI improvement? Open an issue on GitHub or reach out to us directly.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-8 bg-white/5 rounded-3xl border border-white/10 flex gap-6 items-start"
          >
            <Heart className="w-10 h-10 text-red-400 shrink-0" />
            <div>
              <h3 className="text-2xl font-bold text-white mb-2 font-lexend">Spread the Word</h3>
              <p className="text-red-100/60 leading-relaxed">
                The best way to help is to use the app and share it with your friends and family. Let&apos;s learn the Quran together.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
