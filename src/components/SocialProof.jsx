import { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowTrendingUp } from '../assets/svg/icons';
import './SocialProof.css';

const TESTIMONIALS = [
  {
    id: 1,
    quote: 'Vectra completely transformed our data operations. We migrated our entire pipeline in just two weeks with zero downtime.',
    author: 'Sarah Chen',
    role: 'VP of Engineering',
    company: 'TechFlow Systems',
    rating: 5,
  },
  {
    id: 2,
    quote: 'The real-time analytics alone saved us months of R&D. Our team went from building custom dashboards to actionable insights overnight.',
    author: 'Marcus Rivera',
    role: 'Data Science Lead',
    company: 'QuantumScale AI',
    rating: 5,
  },
  {
    id: 3,
    quote: 'Enterprise-grade reliability with startup-level agility. Vectra handles 10 million events per day without breaking a sweat.',
    author: 'Priya Patel',
    role: 'CTO',
    company: 'NeuralOps Inc.',
    rating: 5,
  },
  {
    id: 4,
    quote: 'The automation capabilities are unmatched. We reduced manual data processing by 85% in the first month of deployment.',
    author: 'James Mitchell',
    role: 'Head of Data',
    company: 'Horizon Analytics',
    rating: 5,
  },
];

const LOGOS = ['TechFlow', 'QuantumScale', 'NeuralOps', 'Horizon', 'DataVault', 'CloudPeak'];

const STATS = [
  { number: '99.9%', label: 'Uptime Guarantee', icon: true },
  { number: '85%', label: 'Faster Processing' },
  { number: '10M+', label: 'Events per Day' },
  { number: '500+', label: 'Enterprise Clients' },
];

export default function SocialProof() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const visibleCount = 2;

  const maxSlide = Math.max(0, TESTIMONIALS.length - visibleCount);

  const handlePrev = () => {
    setCurrentSlide(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide(prev => Math.min(maxSlide, prev + 1));
  };

  return (
    <section className="social-proof" id="about" aria-labelledby="social-proof-heading">
      <div className="container">
        {/* Stats row */}
        <div className="social-proof__stats">
          {STATS.map((stat, i) => (
            <div key={i} className="social-proof__stat">
              <span className="stat-number social-proof__stat-number">
                {stat.icon && <ArrowTrendingUp size={20} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.25rem' }} />}
                {stat.number}
              </span>
              <span className="social-proof__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="social-proof__testimonials-section">
          <div className="social-proof__testimonials-header">
            <div>
              <p className="eyebrow">Testimonials</p>
              <h2 id="social-proof-heading" className="social-proof__title">
                Trusted by industry leaders
              </h2>
            </div>
            <div className="social-proof__nav">
              <button
                className="social-proof__nav-btn"
                onClick={handlePrev}
                disabled={currentSlide === 0}
                aria-label="Previous testimonials"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                className="social-proof__nav-btn"
                onClick={handleNext}
                disabled={currentSlide >= maxSlide}
                aria-label="Next testimonials"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="social-proof__carousel">
            <div
              className="social-proof__carousel-track"
              style={{
                transform: `translateX(-${currentSlide * (100 / visibleCount)}%)`,
              }}
            >
              {TESTIMONIALS.map(testimonial => (
                <article key={testimonial.id} className="testimonial-card">
                  <div className="testimonial-card__rating" aria-label={`${testimonial.rating} out of 5 stars`}>
                    {Array.from({ length: testimonial.rating }, (_, i) => (
                      <span key={i} className="testimonial-card__star" aria-hidden="true">★</span>
                    ))}
                  </div>
                  <blockquote className="testimonial-card__quote">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <div className="testimonial-card__author">
                    <div className="testimonial-card__avatar" aria-hidden="true">
                      {testimonial.author.charAt(0)}
                    </div>
                    <div>
                      <p className="testimonial-card__name">{testimonial.author}</p>
                      <p className="testimonial-card__role">{testimonial.role}, {testimonial.company}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Logo bar */}
        <div className="social-proof__logos" aria-label="Trusted by these companies">
          {LOGOS.map((logo, i) => (
            <div key={i} className="social-proof__logo">
              <span className="social-proof__logo-text">{logo}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
