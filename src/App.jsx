import Header from './components/Header';
import Hero from './components/Hero';
import FeatureShowcase from './components/FeatureShowcase';
import PricingMatrix from './components/PricingMatrix';
import SocialProof from './components/SocialProof';
import Footer from './components/Footer';

/**
 * App — Semantic page structure.
 * Single <h1> in Hero, <h2> per section, no heading-level skips.
 * Uses <main>, <header>, <nav>, <section>, <article>, <footer>.
 */
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeatureShowcase />
        <PricingMatrix />
        <SocialProof />
      </main>
      <Footer />
    </>
  );
}
