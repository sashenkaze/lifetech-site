import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { HOME_I18N } from '../data/i18n';

export default function Home() {
  const { lang } = useApp();
  const t = (key) => HOME_I18N[lang]?.[key] ?? key;

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <svg viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="diagLines" width="46" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
                <line x1="0" y1="0" x2="0" y2="46" className="hero-line" strokeWidth="1"/>
              </pattern>
              <filter id="blurA" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="70"/>
              </filter>
            </defs>
            <rect x="500" y="-40" width="700" height="700" fill="url(#diagLines)"/>
            <circle cx="980" cy="140" r="180" className="hero-blob-green" filter="url(#blurA)"/>
            <circle cx="1120" cy="420" r="150" className="hero-blob-blue" filter="url(#blurA)"/>
            <circle cx="640" cy="60" r="2.5" className="hero-dot"/>
            <circle cx="720" cy="120" r="2.5" className="hero-dot"/>
            <circle cx="600" cy="200" r="2.5" className="hero-dot"/>
            <circle cx="800" cy="300" r="2.5" className="hero-dot"/>
          </svg>
        </div>
        <div className="wrap hero-inner">
          <span className="eyebrow">{t('hero_eyebrow')}</span>
          <h1 dangerouslySetInnerHTML={{ __html: t('hero_title_html') }} />
          <p className="lead">{t('hero_lead')}</p>
          <div className="hero-ctas">
            <Link to="/solutions" className="btn btn-primary">
              <span>{t('hero_cta1')}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </Link>
            <Link to="/contact" className="btn btn-ghost">{t('hero_cta2')}</Link>
          </div>
        </div>
      </section>

      {/* QUICK SOLUTION OVERVIEW */}
      <section className="pad" aria-label="Quick solution overview">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">{t('overview_eyebrow')}</span>
            <h2>{t('overview_title')}</h2>
          </div>
          <div className="overview-grid">
            <Link className="overview-card" to="/about#units">
              <span className="qicon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg></span>
              <div><h3>System Integrator</h3><span>{t('ov_si')}</span></div>
            </Link>
            <Link className="overview-card" to="/solutions">
              <span className="qicon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 21h18M4 21V9l8-6 8 6v12M9 21v-6h6v6"/></svg></span>
              <div><h3>{t('ov_banking_title')}</h3><span>{t('ov_banking')}</span></div>
            </Link>
            <Link className="overview-card" to="/about#units">
              <span className="qicon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg></span>
              <div><h3>{t('ov_itgen_title')}</h3><span>{t('ov_itgen')}</span></div>
            </Link>
            <Link className="overview-card" to="/beetpos">
              <span className="qicon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="2" y="7" width="20" height="13" rx="2"/><path d="M16 3h-8v4h8z"/></svg></span>
              <div><h3>BeetPOS</h3><span>{t('ov_beetpos')}</span></div>
            </Link>
            <Link className="overview-card" to="/#beettix">
              <span className="qicon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 8a2 2 0 100 4v4a2 2 0 002 2h12a2 2 0 002-2v-4a2 2 0 100-4V6a2 2 0 00-2-2H6a2 2 0 00-2 2z"/><path d="M9 4v16" strokeDasharray="2 2"/></svg></span>
              <div><h3>BeetTIX</h3><span>{t('ov_beettix')}</span></div>
            </Link>
            <Link className="overview-card" to="/about#units">
              <span className="qicon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="6" y="8" width="12" height="10" rx="2"/><circle cx="9.5" cy="13" r="1"/><circle cx="14.5" cy="13" r="1"/><path d="M12 8V5M9 5h6"/></svg></span>
              <div><h3>{t('ov_robotics_title')}</h3><span>{t('ov_robotics')}</span></div>
            </Link>
            <Link className="overview-card" to="/about#units">
              <span className="qicon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></svg></span>
              <div><h3>ImagineSee Digital Agency</h3><span>{t('ov_imaginesee')}</span></div>
            </Link>
            <Link className="overview-card more" to="/solutions">
              <span className="qicon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
              <div><h3>{t('ov_more_title')}</h3><span>{t('ov_more')}</span></div>
            </Link>
          </div>
        </div>
      </section>

      {/* BEETPOS MINI */}
      <section className="mini-product bg-alt" id="beetpos">
        <div className="wrap mini-grid">
          <div>
            <span className="beet-badge" style={{borderColor:'var(--line)', color:'var(--green)'}}>{t('mini_beetpos_badge')}</span>
            <h2>{t('mini_beetpos_title')}</h2>
            <p>{t('mini_beetpos_sub')}</p>
            <div className="mini-ctas">
              <a href="https://beetpos.lifetech.co.id/login" target="_blank" rel="noopener" className="btn btn-blue">
                <span>{t('beetpos_login')}</span>
              </a>
              <Link to="/beetpos" className="btn btn-ghost">{t('mini_learn_more')}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* BEETTIX MINI */}
      <section className="mini-product" id="beettix">
        <div className="wrap mini-grid">
          <div>
            <span className="beet-badge" style={{borderColor:'var(--line)', color:'var(--green)'}}>{t('mini_beettix_badge')}</span>
            <h2>{t('mini_beettix_title')}</h2>
            <p>{t('mini_beettix_sub')}</p>
            <div className="mini-ctas">
              <a href="https://beettix.lifetech.co.id/login" target="_blank" rel="noopener" className="btn btn-blue">
                <span>{t('beettix_login')}</span>
              </a>
              <Link to="/contact" className="btn btn-ghost">{t('mini_contact_sales')}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* BLOG HIGHLIGHT */}
      <section className="pad bg-alt">
        <div className="wrap">
          <div className="blog-highlight-head">
            <div>
              <span className="eyebrow">{t('insights_eyebrow')}</span>
              <h2 style={{marginTop:'14px', fontSize:'clamp(24px,3vw,34px)'}}>{t('blog_highlight_title')}</h2>
            </div>
            <Link to="/insights" className="btn btn-ghost">{t('blog_highlight_cta')}</Link>
          </div>
          <div className="insight-grid">
            <div className="insight-card">
              <span className="insight-badge">{t('insights_badge')}</span>
              <h3>{t('insight1_title')}</h3>
            </div>
            <div className="insight-card">
              <span className="insight-badge">{t('insights_badge')}</span>
              <h3>{t('insight2_title')}</h3>
            </div>
            <div className="insight-card">
              <span className="insight-badge">{t('insights_badge')}</span>
              <h3>{t('insight3_title')}</h3>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
