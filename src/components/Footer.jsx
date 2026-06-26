import { LinkSolid, LinkIcon, ChevronUpSolid } from '../assets/svg/icons';
import './Footer.css';

const FOOTER_LINKS = {
  Product: ['Features', 'Pricing', 'Integrations', 'Changelog', 'Documentation'],
  Company: ['About', 'Blog', 'Careers', 'Press Kit', 'Contact'],
  Resources: ['Help Center', 'API Reference', 'Status Page', 'Community', 'Partners'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'],
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        {/* Big wordmark */}
        <div className="footer__wordmark" aria-hidden="true">
          VECTRA
        </div>

        {/* Main footer content */}
        <div className="footer__grid">
          {/* Brand column */}
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-mark">⬡</span>
              <span className="footer__logo-text">Vectra</span>
            </div>
            <p className="footer__tagline">
              AI-driven data automation for modern teams. Transform, automate, and scale
              your data pipelines with intelligence.
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="Twitter">
                <LinkIcon size={18} />
              </a>
              <a href="#" className="footer__social-link" aria-label="GitHub">
                <LinkSolid size={18} />
              </a>
              <a href="#" className="footer__social-link" aria-label="LinkedIn">
                <LinkIcon size={18} />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category} className="footer__column">
              <h3 className="footer__column-title">{category}</h3>
              <ul className="footer__list">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className="footer__link">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © 2026 Vectra. All rights reserved.
          </p>
          <button
            className="footer__back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <ChevronUpSolid size={16} />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
