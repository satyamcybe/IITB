import './CTASection.css';

export default function CTASection() {
  return (
    <section className="cta-section" aria-labelledby="cta-heading">
      <div className="container">
        <div className="cta-card">
          {/* Animated lights */}
          <div className="cta-light l1" />
          <div className="cta-light l2" />
          
          <div className="cta-content">
            <h2 id="cta-heading" className="cta-title">
              Supercharge your pipelines
              <br />
              with autonomous agents
            </h2>
            
            <p className="cta-desc">
              Join teams shipping millions of transformation jobs with zero downtime and schema self-healing.
            </p>
            
            <div className="cta-buttons">
              <a href="#pricing" className="cta-btn-primary">
                Deploy in 5 Minutes
              </a>
              <a href="#demo" className="cta-btn-secondary">
                Request Pilot Access
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
