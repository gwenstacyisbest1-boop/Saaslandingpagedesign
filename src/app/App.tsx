import { Hero } from './components/Hero';
import { FeaturesGrid } from './components/FeaturesGrid';
import { HowItWorks } from './components/HowItWorks';
import { Integrations } from './components/Integrations';
import { CodePreview } from './components/CodePreview';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { CountdownBanner } from './components/CountdownBanner';
import { FloatingCTA } from './components/FloatingCTA';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <CountdownBanner />
      <Hero />
      <FeaturesGrid />
      <HowItWorks />
      <CodePreview />
      <Integrations />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Footer />
      <FloatingCTA />
    </div>
  );
}
