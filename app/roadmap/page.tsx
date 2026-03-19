'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PageHeader } from '@/components/PageHeader';
import { motion } from 'motion/react';

export default function RoadmapPage() {
  const milestones = [
    { title: "AI Art Studio", status: "Planned", description: "Successfully integrated Gemini 3 Pro AI for high-definition spiritual art generation." },
    { title: "Core Game Modes", status: "Complete", description: "Guess the Verse and Mini Games are fully functional for interactive learning." },
    { title: "Hive Persistence", status: "In Progress", description: "Implementing local data storage for progress tracking and offline capabilities." },
    { title: "Audio Sync", status: "Planned", description: "Adding immersive recitations with verse-level highlighting." },
    { title: "Multiplayer Quizzes", status: "Planned", description: "Compete with friends and family in real-time Quranic challenges." },
  ];

  return (
    <main className="min-h-screen bg-red-950">
      <Navbar />
      <PageHeader
        title="Project"
        highlight="Roadmap"
        description="See what's next for Quranify and how we're building the future of Quranic learning."
      />

      <div className="pb-24 container mx-auto px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-white/5 rounded-3xl border border-white/10"
            >
              <div className="flex items-center justify-between mb-6">
                <span className={`text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-tighter ${milestone.status === 'In Progress' ? 'bg-yellow-400 text-red-950' : 'bg-red-600/20 text-red-400'}`}>
                  {milestone.status}
                </span>
                <button className="flex items-center gap-1 text-[10px] font-black text-white/40 hover:text-yellow-400 transition-colors uppercase tracking-tighter group">
                  <motion.span whileTap={{ scale: 1.5 }}>👍</motion.span>
                  Vote
                </button>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-lexend">{milestone.title}</h3>
              <p className="text-red-100/60 leading-relaxed">
                {milestone.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
