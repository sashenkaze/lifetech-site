import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { SOLUTION_DETAILS } from '../data/solutionDetails';
import { SOLUTIONS } from '../data/solutions';

export default function SolutionDetail() {
  const { slug } = useParams();
  const { lang } = useApp();
  const navigate = useNavigate();

  const solution = SOLUTION_DETAILS.find(s => s.slug === slug);

  if (!solution) {
    return (
      <section className="pad">
        <div className="wrap" style={{ textAlign: 'center', paddingTop: '80px' }}>
          <h1 style={{ fontSize: '48px', marginBottom: '16px' }}>404</h1>
          <p style={{ color: 'var(--muted)', marginBottom: '24px' }}>Solution not found.</p>
          <Link to="/solutions" className="btn btn-primary">Back to Solutions</Link>
        </div>
      </section>
    );
  }

  const categoryData = SOLUTIONS.find(c => c.key === solution.category);
  const categoryName = categoryData ? (lang === 'id' ? categoryData.id : categoryData.en) : solution.category;

  const relatedSolutions = SOLUTION_DETAILS
    .filter(s => s.category === solution.category && s.slug !== slug)
    .slice(0, 3);

  const renderIcon = (iconName) => {
    const icons = {
      database: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg>,
      zap: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
      'file-text': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>,
      link: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>,
      shield: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
      'bar-chart': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>,
      eye: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
      cpu: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>,
      'user-check': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
      list: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>,
      activity: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
      smartphone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>,
      globe: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>,
      'user-plus': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>,
      'credit-card': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
      bell: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>,
      settings: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
      'dollar-sign': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>,
      clock: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
      calendar: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
      users: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
      briefcase: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>,
      'shopping-cart': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 001.96-1.61L23 6H6"/></svg>,
      package: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
      'map-pin': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
      tag: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>,
      'refresh-cw': <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></svg>,
    };
    return icons[iconName] || icons['zap'];
  };

  const checkIcon = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="sol-detail-hero">
        <div className="sol-detail-hero-bg" aria-hidden="true">
          <svg viewBox="0 0 1200 480" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="sdDiag" patternUnits="userSpaceOnUse" width="32" height="32" patternTransform="rotate(30)">
                <line x1="0" y1="0" x2="0" y2="32" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
                <line x1="0" y1="0" x2="32" y2="0" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="1200" height="480" fill="url(#sdDiag)"/>
            <ellipse cx="900" cy="100" rx="320" ry="220" fill="var(--green)" opacity="0.12"/>
            <ellipse cx="180" cy="380" rx="240" ry="160" fill="var(--blue-1)" opacity="0.10"/>
            <circle cx="1100" cy="400" r="4" fill="rgba(255,255,255,0.3)"/>
            <circle cx="60" cy="80" r="3" fill="rgba(255,255,255,0.25)"/>
            <circle cx="600" cy="440" r="5" fill="rgba(255,255,255,0.15)"/>
          </svg>
        </div>
        <div className="wrap">
          <div className="sol-detail-grid">
            {/* LEFT */}
            <div>
              <span className="eyebrow">{categoryName}</span>
              <h1>{solution.title}</h1>
              <p className="lead">{lang === 'id' ? solution.subtitle.id : solution.subtitle.en}</p>
              <div className="sol-detail-ctas">
                {solution.scheduleDemoUrl ? (
                  <Link to={solution.scheduleDemoUrl} className="btn btn-primary">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                    Schedule Demo
                  </Link>
                ) : null}
                {solution.brochureUrl ? (
                  <a href={solution.brochureUrl} className="btn btn-ghost" target="_blank" rel="noreferrer">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    Download Brochure
                  </a>
                ) : (
                  <Link to="/contact" className="btn btn-ghost" style={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.2)' }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    Download Brochure
                  </Link>
                )}
              </div>
            </div>
            {/* RIGHT */}
            <div className="sol-overview-card">
              <h3>Solution Overview</h3>
              <ul className="sol-overview-points">
                {solution.hero.overviewPoints.map((pt, i) => (
                  <li key={i}>
                    {checkIcon}
                    <span>{lang === 'id' ? pt.id : pt.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section className="sol-about bg-alt">
        <div className="wrap">
          <div className="sol-about-inner">
            <span className="eyebrow">About</span>
            <h2 style={{ fontSize: 'clamp(24px,3vw,36px)', marginTop: '14px', lineHeight: '1.2' }}>{solution.title}</h2>
            <p>{lang === 'id' ? solution.about.id : solution.about.en}</p>
          </div>
        </div>
      </section>

      {/* ===== KEY FEATURES SECTION ===== */}
      <section className="pad">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Key Features</span>
            <h2>What makes it powerful.</h2>
          </div>
          <div className="features-grid">
            {solution.features.map((feat, i) => (
              <div className="feature-card" key={i}>
                <div className="feat-icon" aria-hidden="true">
                  {renderIcon(feat.icon)}
                </div>
                <h3>{lang === 'id' ? feat.title.id : feat.title.en}</h3>
                <p>{lang === 'id' ? feat.description.id : feat.description.en}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== RELATED PRODUCTS SECTION ===== */}
      {relatedSolutions.length > 0 && (
        <section className="pad bg-alt">
          <div className="wrap">
            <div className="sec-head">
              <span className="eyebrow">Related Solutions</span>
              <h2>You might also like.</h2>
            </div>
            <div className="related-grid">
              {relatedSolutions.map(rel => (
                <Link to={`/solutions/${rel.slug}`} key={rel.slug} className="related-card" style={{ textDecoration: 'none' }}>
                  <h3>{rel.title}</h3>
                  <span>{lang === 'id' ? rel.subtitle.id : rel.subtitle.en}</span>
                  <span className="arrow">Explore →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== CTA SECTION ===== */}
      <section className="sol-cta-section">
        <div className="sol-cta-bg" aria-hidden="true">
          <svg viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="sdCtaDiag" patternUnits="userSpaceOnUse" width="28" height="28" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="28" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="1200" height="400" fill="url(#sdCtaDiag)"/>
            <ellipse cx="200" cy="200" rx="300" ry="200" fill="var(--green)" opacity="0.08"/>
            <ellipse cx="1000" cy="200" rx="280" ry="180" fill="var(--blue-1)" opacity="0.07"/>
          </svg>
        </div>
        <div className="wrap">
          <div className="sol-cta-inner">
            <h2>Ready to transform your operations?</h2>
            <p>
              {lang === 'id'
                ? 'Hubungi tim kami untuk demonstrasi langsung dan konsultasi kebutuhan bisnis Anda.'
                : 'Contact our team for a live demo and consultation on your business needs.'}
            </p>
            <div className="sol-cta-btns">
              <Link to="/contact" className="btn btn-blue">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                Schedule Demo
              </Link>
              <Link to="/contact" className="btn btn-ghost" style={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.2)' }}>
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
