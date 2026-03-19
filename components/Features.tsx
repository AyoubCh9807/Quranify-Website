'use client';

import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Brain, PenTool, Palette, Monitor, Database, Music } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: "Guess the Verse",
    description: "Test your memory by completing the ayah accurately. A fun way to reinforce your hifz.",
    color: "red",
    glow: "rgba(220,38,38,0.15)"
  },
  {
    icon: PenTool,
    title: "Finish the Surah",
    description: "Type the missing verses to complete the entire surah. Master the flow of the Quran.",
    color: "yellow",
    glow: "rgba(234,179,8,0.1)"
  },
  {
    icon: Palette,
    title: "Modern Design",
    description: "A vibrant yellow and red color palette with a clean, responsive layout for all ages.",
    color: "red",
    glow: "rgba(220,38,38,0.15)"
  },
  {
    icon: Monitor,
    title: "Mobile First",
    description: "Optimized for mobile devices. Play anywhere on your phone.",
    color: "yellow",
    glow: "rgba(234,179,8,0.1)"
  },
  {
    icon: Database,
    title: "Local Persistence",
    description: "Saves your progress using Hive database. Your journey is always safe.",
    color: "red",
    comingSoon: true,
    glow: "rgba(220,38,38,0.15)"
  },
  {
    icon: Music,
    title: "Audio Support",
    description: "Integrated audio players for a rich, immersive learning experience.",
    color: "yellow",
    comingSoon: true,
    glow: "rgba(234,179,8,0.1)"
  }
];

export function Features() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    mouseX.set(clientX);
    mouseY.set(clientY);
  };

  const bgX = useSpring(useTransform(mouseX, [0, 2000], [0, 50]), { stiffness: 50, damping: 20 });
  const bgY = useSpring(useTransform(mouseY, [0, 2000], [0, 50]), { stiffness: 50, damping: 20 });

  return (
    <section
      id="features"
      onMouseMove={handleMouseMove}
      className="py-24 bg-red-950 relative overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight font-lexend"
          >
            Engaging <span className="text-yellow-400">Game Modes</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-red-100/60 leading-relaxed font-jakarta"
          >
            Master your Quranic knowledge through interactive challenges designed to make learning a joy.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={feature.comingSoon ? {} : {
                y: -10,
                backgroundColor: "rgba(255,255,255,0.08)",
                boxShadow: `0 20px 40px -20px ${feature.glow}`
              }}
              className={`p-8 bg-white/5 rounded-[2.5rem] border border-white/10 transition-all relative overflow-hidden flex flex-col items-start ${feature.comingSoon ? 'opacity-50 cursor-not-allowed' : 'group'}`}
            >
              {feature.comingSoon && (
                <div className="absolute top-4 right-4 bg-yellow-400 text-red-950 text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-tighter z-20">
                  Coming Soon
                </div>
              )}
              <div className={`w-14 h-14 rounded-2xl bg-${feature.color}-500/20 flex items-center justify-center mb-6 ${!feature.comingSoon && 'group-hover:scale-110 group-hover:bg-white/20'} transition-all duration-500`}>
                <feature.icon className={`w-7 h-7 text-${feature.color}-400 group-hover:text-white transition-colors`} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 tracking-tight font-lexend">{feature.title}</h3>
              <p className="text-red-100/60 leading-relaxed text-sm font-jakarta">
                {feature.description}
              </p>

              {!feature.comingSoon && (
                <motion.div
                  className="mt-6 flex items-center gap-2 text-yellow-400 text-xs font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Learn More <div className="w-4 h-[2px] bg-yellow-400" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Background Parallax Elements */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/10 blur-[120px] rounded-full -mr-48 -mt-48 pointer-events-none"
      />
      <motion.div
        style={{ x: useTransform(bgX, v => -v), y: useTransform(bgY, v => -v) }}
        className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-yellow-400/5 blur-[120px] rounded-full -ml-48 -mb-48 pointer-events-none"
      />
    </section>
  );
}
