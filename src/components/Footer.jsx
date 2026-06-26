import { LinkSolid, LinkIcon, ChevronUpSolid } from '../assets/svg/icons';
import './Footer.css';

const FOOTER_LINKS = {
  Product: ['Features', 'Pricing', 'Integrations', 'Changelog'],
  Developers: ['Documentation', 'API Reference', 'Status Page', 'GitHub'],
  Company: ['About', 'Blog', 'Careers', 'Contact'],
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
  };

  return (
    <footer className="footer" role="contentinfo">
      {/* Big watermark behind footer */}
      <div className="footer__wordmark" aria-hidden="true">
        VECTRA
      </div>

      <div className="container footer__container">
        <div className="footer__grid">
          {/* Brand info column */}
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-mark">⬡</span>
              <span className="footer__logo-text">Vectra</span>
            </div>
            
            <p className="footer__tagline">
              Autonomous AI-driven data automation. Deploy pipelines instantly, clean schemas automatically.
            </p>

            <div className="footer__status font-mono">
              <span className="status-dot animate-pulse" />
              <span>SYSTEMS: ONLINE</span>
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category} className="footer__column">
              <h3 className="footer__column-title">{category}</h3>
              <ul className="footer__list">
                {links.map(link => {
                  let href = '#';
                  if (link === 'Features') href = '#features';
                  if (link === 'Pricing') href = '#pricing';
                  if (link === 'Documentation') href = '#demo';
                  
                  return (
                    <li key={link}>
                      <a href={href} className="footer__link">{link}</a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          {/* Newsletter subscription */}
          <div className="footer__column footer__newsletter">
            <h3 className="footer__column-title">Newsletter</h3>
            <p className="newsletter-desc text-dim">Subscribe for pipeline engine releases.</p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input 
                type="email" 
                placeholder="you@company.com" 
                required 
                className="newsletter-input font-mono" 
                aria-label="Email address"
              />
              <button type="submit" className="newsletter-btn font-mono">JOIN</button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © 2026 Vectra Inc. All rights reserved.
          </p>
          
          <div className="footer__socials">
            <a href="#" className="footer__social-icon" aria-label="GitHub"><LinkSolid size={16} /></a>
            <a href="#" className="footer__social-icon" aria-label="LinkedIn"><LinkIcon size={16} /></a>
          </div>

          <button
            className="footer__back-to-top font-mono"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <ChevronUpSolid size={12} />
            BACK TO TOP
          </button>
        </div>
      </div>
    </footer>
  );
}
