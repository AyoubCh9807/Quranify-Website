'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PageHeader } from '@/components/PageHeader';
import { motion } from 'motion/react';

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-red-950">
      <Navbar />
      <PageHeader 
        title="Terms of" 
        highlight="Service" 
        description="By using Quranify, you agree to these terms. Please read them carefully." 
      />
      
      <div className="pb-24 container mx-auto px-6">
        <div className="max-w-4xl mx-auto space-y-8 text-red-100/60 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-lexend">Acceptance of Terms</h2>
            <p>By accessing or using Quranify, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-lexend">Use License</h2>
            <p>Permission is granted to use Quranify for personal, non-commercial use. This is the grant of a license, not a transfer of title.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-lexend">Disclaimer</h2>
            <p>Quranify is provided &quot;as is&quot;. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-lexend">Limitations</h2>
            <p>In no event shall Quranify or its developers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use Quranify.</p>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
