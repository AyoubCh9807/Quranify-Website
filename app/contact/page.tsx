'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PageHeader } from '@/components/PageHeader';
import { motion } from 'motion/react';
import { Mail, Github, Twitter, MessageSquare } from 'lucide-react';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-red-950">
      <Navbar />
      <PageHeader 
        title="Get in" 
        highlight="Touch" 
        description="Have a question or want to contribute? We'd love to hear from you." 
      />
      
      <div className="pb-24 container mx-auto px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-12 bg-white/5 rounded-[3rem] border border-white/10 text-center"
          >
            <Mail className="w-12 h-12 text-red-400 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-white mb-4 font-lexend">Email Us</h3>
            <p className="text-red-100/60 leading-relaxed mb-8">
              For general inquiries or support, feel free to reach out via email.
            </p>
            <div className="flex flex-col items-center gap-2">
              <a href="mailto:ayoubcheminguia0@gmail.com" className="text-yellow-400 font-bold hover:underline">ayoubcheminguia0@gmail.com</a>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText('ayoubcheminguia0@gmail.com');
                  alert('Email copied to clipboard!');
                }}
                className="text-[10px] font-black text-white/20 hover:text-white transition-colors uppercase tracking-widest"
              >
                Copy to clipboard
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="p-12 bg-white/5 rounded-[3rem] border border-white/10 text-center"
          >
            <Github className="w-12 h-12 text-yellow-400 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-white mb-4 font-lexend">GitHub</h3>
            <p className="text-red-100/60 leading-relaxed mb-8">
              Open an issue or contribute to the project directly on GitHub.
            </p>
            <a href="https://github.com/AyoubCh9807/Quranify" target="_blank" rel="noopener noreferrer" className="text-yellow-400 font-bold hover:underline">AyoubCh9807/Quranify</a>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
