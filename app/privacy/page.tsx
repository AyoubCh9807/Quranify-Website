'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PageHeader } from '@/components/PageHeader';
import { motion } from 'motion/react';

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-red-950">
      <Navbar />
      <PageHeader 
        title="Privacy" 
        highlight="Policy" 
        description="Your privacy is important to us. Learn how we handle your data." 
      />
      
      <div className="pb-24 container mx-auto px-6">
        <div className="max-w-4xl mx-auto space-y-8 text-red-100/60 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-lexend">Data Collection</h2>
            <p>Quranify does not collect any personal information from its users. The application is designed to be used offline and does not require an account to access its core features.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-lexend">Local Storage</h2>
            <p>We use Hive for local storage to save your progress and settings. This data is stored locally on your device and is not shared with any third parties.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-lexend">Analytics</h2>
            <p>We may use anonymized analytics to improve the user experience and track app performance. This data is not linked to any personal information.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-lexend">Changes to This Policy</h2>
            <p>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.</p>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
