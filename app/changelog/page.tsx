'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PageHeader } from '@/components/PageHeader';
import { motion } from 'motion/react';

export default function ChangelogPage() {
  const updates = [
    { version: "v0.1.0", date: "March 2026", description: "Initial release of Quranify with core gamemodes." },
    { version: "v0.1.1", date: "March 2026", description: "Fixed network permissions." },
  ];

  return (
    <main className="min-h-screen bg-red-950">
      <Navbar />
      <PageHeader
        title="Project"
        highlight="Changelog"
        description="Track the evolution of Quranify and see what's new in each version."
      />

      <div className="pb-24 container mx-auto px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          {updates.reverse().map((update, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 border-l-2 border-red-600/30"
            >
              <div className="absolute left-[-9px] top-0 w-4 h-4 bg-red-600 rounded-full shadow-lg shadow-red-600/50" />
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-black text-white font-lexend">{update.version}</span>
                  <span className="text-sm text-red-100/40 uppercase tracking-widest font-bold">{update.date}</span>
                </div>
              </div>
              <p className="text-lg text-red-100/60 leading-relaxed">
                {update.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
