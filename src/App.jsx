import Header from './components/Header';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import FeatureShowcase from './components/FeatureShowcase';
import ProductDemo from './components/ProductDemo';
import PricingMatrix from './components/PricingMatrix';
import Metrics from './components/Metrics';
import SocialProof from './components/SocialProof';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import BackgroundLayout from './components/BackgroundLayout';
import CustomCursor from './components/CustomCursor';

/**
 * App — Semantic page structure.
 * Single <h1> in Hero, <h2> per section, no heading-level skips.
 * Uses <main>, <header>, <nav>, <section>, <article>, <footer>.
 */
export default function App() {
  return (
    <>
      <CustomCursor />
      <BackgroundLayout />
      <Header />
      <main>
        <Hero />
        <Timeline />
        <FeatureShowcase />
        <ProductDemo />
        <PricingMatrix />
        <Metrics />
        <SocialProof />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}

