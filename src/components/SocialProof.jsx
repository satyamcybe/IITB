import './SocialProof.css';

const REVIEWS = [
  {
    id: 1,
    quote: 'Vectra completely transformed our data operations. We migrated our entire pipeline in just two weeks with zero downtime.',
    author: 'Sarah Chen',
    role: 'VP of Engineering',
    company: 'TechFlow Systems',
    metric: 'Saves 42h/mo',
    stars: 5,
  },
  {
    id: 2,
    quote: 'The real-time analytics alone saved us months of R&D. Our team went from building custom dashboards to actionable insights.',
    author: 'Marcus Rivera',
    role: 'Data Science Lead',
    company: 'QuantumScale AI',
    metric: '-85% Latency',
    stars: 5,
  },
  {
    id: 3,
    quote: 'Enterprise-grade reliability with startup-level agility. Vectra handles 10 million events per day without breaking a sweat.',
    author: 'Priya Patel',
    role: 'CTO',
    company: 'NeuralOps Inc.',
    metric: '100% SLA',
    stars: 5,
  },
  {
    id: 4,
    quote: 'The automation capabilities are unmatched. We reduced manual data processing by 85% in the first month of deployment.',
    author: 'James Mitchell',
    role: 'Head of Data',
    company: 'Horizon Analytics',
    metric: '85% Ingestion Gain',
    stars: 5,
  },
];

const LOGOS = ['TechFlow', 'QuantumScale', 'NeuralOps', 'Horizon', 'DataVault', 'CloudPeak', 'VectraScale', 'CoreData'];

export default function SocialProof() {
  return (
    <section className="social-proof" id="about" aria-labelledby="social-proof-heading">
      <div className="container">
        
        <div className="social-proof__header-center">
          <p className="eyebrow">User Testimonials</p>
          <h2 id="social-proof-heading" className="social-proof__title-center">
            Trusted by industry innovators
          </h2>
          <p className="social-proof__subtitle-center">
            Hear from engineering leaders scaling pipelines without operational overhead.
          </p>
        </div>

        {/* Continuous Autoscrolling Reviews Marquee */}
        <div className="reviews-marquee-container">
          <div className="reviews-marquee-track">
            {/* Repeated review set to enable infinite looping */}
            {REVIEWS.concat(REVIEWS).map((review, index) => (
              <article key={index} className="review-card">
                <div className="review-card__header">
                  <div className="review-card__stars">
                    {Array.from({ length: review.stars }, (_, i) => (
                      <span key={i} className="star-icon">★</span>
                    ))}
                  </div>
                  <span className="review-card__metric font-mono">{review.metric}</span>
                </div>
                
                <blockquote className="review-card__quote">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                
                <div className="review-card__footer">
                  <div className="review-card__avatar">
                    {review.author.charAt(0)}
                  </div>
                  <div className="review-card__meta">
                    <p className="review-card__name">{review.author}</p>
                    <p className="review-card__role">{review.role}, {review.company}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Brand Infinite Marquee */}
        <div className="social-proof__marquee-section">
          <p className="marquee-title font-mono">INTEGRATED WAREHOUSES & TARGETS</p>
          <div className="marquee-wrapper">
            <div className="marquee-track">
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
