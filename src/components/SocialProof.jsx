import { useState, useEffect, useRef } from 'react';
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

const LOGOS = ['TechFlow', 'QuantumScale', 'NeuralOps', 'Horizon', 'DataVault', 'CloudPeak', 'VectraScale', 'CoreData', 'DeltaPulse'];

export default function SocialProof() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const autoPlayRef = useRef(null);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  // Autoplay functionality
  useEffect(() => {
    autoPlayRef.current = handleNext;
  });

  useEffect(() => {
    const play = () => {
      autoPlayRef.current();
    };
    const interval = setInterval(play, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="social-proof" id="about" aria-labelledby="social-proof-heading">
      <div className="container">
        
        {/* Testimonials Block */}
        <div className="social-proof__testimonials-section">
          <div className="social-proof__testimonials-header">
            <div>
              <p className="eyebrow">User Testimonials</p>
              <h2 id="social-proof-heading" className="social-proof__title">
                Trusted by industry innovators
              </h2>
            </div>
            <div className="social-proof__nav">
              <button
                className="social-proof__nav-btn"
                onClick={handlePrev}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                className="social-proof__nav-btn"
                onClick={handleNext}
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="social-proof__carousel">
            <div
              className="social-proof__carousel-track"
              style={{
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {TESTIMONIALS.map((testimonial) => (
                <div key={testimonial.id} className="testimonial-slide">
                  <article className="testimonial-card">
                    <div className="testimonial-card__quote-mark">“</div>
                    
                    <blockquote className="testimonial-card__quote">
                      {testimonial.quote}
                    </blockquote>
                    
                    <div className="testimonial-card__footer">
                      <div className="testimonial-card__author">
                        <div className="testimonial-card__avatar">
                          {testimonial.author.charAt(0)}
                        </div>
                        <div>
                          <p className="testimonial-card__name">{testimonial.author}</p>
                          <p className="testimonial-card__role">{testimonial.role}</p>
                        </div>
                      </div>
                      <div className="testimonial-card__company font-mono">
                        {testimonial.company}
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="social-proof__dots">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                className={`social-proof__dot ${currentSlide === index ? 'social-proof__dot--active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Brand Infinite Marquee */}
        <div className="social-proof__marquee-section">
          <p className="marquee-title font-mono">INTEGRATED TARGETS & SPONSORS</p>
          <div className="marquee-wrapper">
            <div className="marquee-track">
              {/* First list */}
              {LOGOS.concat(LOGOS).map((logo, index) => (
                <div key={index} className="marquee-item">
                  <span className="marquee-icon">⬡</span>
                  <span className="marquee-text">{logo}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
