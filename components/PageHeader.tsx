'use client';

import { motion } from 'motion/react';

interface PageHeaderProps {
  title: string;
  highlight?: string;
  description: string;
}

export function PageHeader({ title, highlight, description }: PageHeaderProps) {
  return (
    <div className="pt-32 pb-16 container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto text-center md:text-left"
      >
        <h1 className="text-5xl lg:text-7xl font-black text-white mb-8 tracking-tighter font-lexend">
          {title} {highlight && <span className="text-yellow-400">{highlight}</span>}
        </h1>
        <p className="text-xl text-red-100/70 leading-relaxed max-w-2xl mx-auto md:mx-0">
          {description}
        </p>
      </motion.div>
    </div>
  );
}
