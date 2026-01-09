import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import ProblemStatement from '@/components/sections/ProblemStatement';
import ValueProposition from '@/components/sections/ValueProposition';
import Features from '@/components/sections/Features';
import ProofMetrics from '@/components/sections/ProofMetrics';
import Testimonials from '@/components/sections/Testimonials';
import CTASection from '@/components/sections/CTASection';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProblemStatement />
        <ValueProposition />
        <Features />
        <ProofMetrics />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
