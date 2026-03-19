import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { StatsCounter } from '@/components/StatsCounter';
import { TechStack } from '@/components/TechStack';
import { Features } from '@/components/Features';
import { MiniGame } from '@/components/MiniGame';
import { Footer } from '@/components/Footer';
import { BackToTop } from '@/components/BackToTop';

export default function Home() {
  return (
    <main className="min-h-screen bg-red-950 selection:bg-red-500 selection:text-white">
      <Navbar />
      <Hero />
      <StatsCounter />
      <TechStack />
      <Features />
      <MiniGame />
      <Footer />
      <BackToTop />
    </main>
  );
}
