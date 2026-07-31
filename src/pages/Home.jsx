import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { HOME_I18N } from '../data/i18n';
import { useState, useEffect, useCallback } from 'react';

const WP_BASE = 'http://localhost/wordpress/wp-json/wp/v2';

// Helper decode HTML entities (fix &amp; dari WP API)
function decodeHTML(str) {
  if (!str) return '';
  const txt = document.createElement('textarea');
  txt.innerHTML = str;
  return txt.value;
}

async function fetchHomePage(langCode) {
  const slug = langCode === 'en' ? 'home-en' : 'home';
  const res = await fetch(`${WP_BASE}/pages?slug=${slug}&_fields=acf`);
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${slug}`);
  const data = await res.json();
  if (!data?.length) throw new Error(`Page "${slug}" not found`);
  return data[0];
}

export default function Home() {
  const { lang } = useApp();
  const t = useCallback((key) => HOME_I18N[lang]?.[key] ?? key, [lang]);

  // ========== WORDPRESS: prefetch kedua bahasa sekaligus ==========
  const [wpBoth, setWpBoth]   = useState({ id: null, en: null });
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    let cancelled = false;
    const fetchBoth = async () => {
      try {
        setLoading(true);
        setError(null);
        const [idData, enData] = await Promise.all([
          fetchHomePage('id'),
          fetchHomePage('en'),
        ]);
        if (!cancelled) {
          setWpBoth({ id: idData, en: enData });
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
          console.error('[Home] WP fetch error:', err);
        }
      }
    };
    fetchBoth();
    return () => { cancelled = true; };
  }, []); // satu kali saat mount

  // Pilih bahasa aktif dari cache — tidak ada re-fetch
  const acf = wpBoth[lang]?.acf ?? null;

  const getACF = useCallback((path) => {
    if (!acf) return null;
    return path.split('.').reduce((obj, key) => (obj && typeof obj === 'object' ? obj[key] : null), acf);
  }, [acf]);

  // State for media URLs
  const [mediaUrls, setMediaUrls] = useState({});

  // Fetch media URLs from WordPress
  useEffect(() => {
    const fetchMediaUrls = async () => {
      const blogCards = getACF('home_blog_highlight.blog_cards');
      if (!blogCards || !Array.isArray(blogCards)) return;

      const mediaIds = blogCards
        .map(card => card.blog_image)
        .filter(id => id && /^\d+$/.test(id));

      if (mediaIds.length === 0) return;

      try {
        const mediaPromises = mediaIds.map(id =>
          fetch(`${WP_BASE}/media/${id}`)
            .then(res => res.ok ? res.json() : null)
            .catch(() => null)
        );

        const mediaData = await Promise.all(mediaPromises);
        
        const urlMap = {};
        mediaData.forEach((media, idx) => {
          if (media && media.source_url) {
            urlMap[mediaIds[idx]] = media.source_url;
          }
        });

        setMediaUrls(urlMap);
        console.log('[Home] Media URLs loaded:', urlMap);
      } catch (err) {
        console.error('[Home] Error fetching media:', err);
      }
    };

    fetchMediaUrls();
  }, [acf, getACF]);

  // Skeleton inline sederhana
  const Sk = ({ w = '100%', h = '20px', mb = '0', r = '4px' }) => (
    <div className="skeleton" style={{ width: w, height: h, marginBottom: mb, borderRadius: r }} />
  );

  // Debug console for video fields
  useEffect(() => {
    console.log('[Home] Loading state:', loading);
    console.log('[Home] ACF loaded:', !!acf);
    
    if (acf) {
      console.log('[Home] ACF Data loaded:', acf);
      console.log('[Home] BeetPOS preview_video:', getACF('home_beetpos.preview_video'));
      console.log('[Home] BeetTIX preview_video:', getACF('home_beettix.preview_video'));
      
      // Check if video elements should render
      console.log('[Home] BeetPOS video should render:', !loading && true); // Using local video
      console.log('[Home] BeetTIX video should render:', !loading && true); // Using local video
    }
  }, [acf, getACF, loading]);

  if (error) {
    return (
      <section className="pad">
        <div className="wrap" style={{ textAlign: 'center', paddingTop: '80px' }}>
          <p style={{ color: 'var(--muted)' }}>Gagal memuat konten. Silakan refresh.</p>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* ===== HERO ===== */}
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
          {loading ? (
            <>
              <Sk w="160px" h="14px" mb="18px" />
              <Sk w="80%" h="52px" mb="14px" r="6px" />
              <Sk w="60%" h="20px" mb="32px" />
              <div style={{ display: 'flex', gap: '12px' }}>
                <Sk w="140px" h="44px" r="8px" />
                <Sk w="120px" h="44px" r="8px" />
              </div>
            </>
          ) : (
            <>
              <span className="eyebrow">{getACF('home_hero.hero_eyebrow')}</span>
              <h1 dangerouslySetInnerHTML={{ __html: getACF('home_hero.hero_title_html') }} />
              <p className="lead">{getACF('home_hero.hero_lead')}</p>
              <div className="hero-ctas">
                <Link to="/solutions" className="btn btn-primary">
                  <span>{getACF('home_hero.hero_cta1')}</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                </Link>
                <Link to="/contact" className="btn btn-ghost">{getACF('home_hero.hero_cta2')}</Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ===== QUICK SOLUTION OVERVIEW ===== */}
      <section className="pad" aria-label="Quick solution overview">
        <div className="wrap">
          <div className="sec-head">
            {loading ? (
              <>
                <Sk w="140px" h="13px" mb="12px" />
                <Sk w="55%" h="32px" r="6px" />
              </>
            ) : (
              <>
                <span className="eyebrow">{getACF('home_overview.section_eyebrow')}</span>
                <h2>{getACF('home_overview.section_title')}</h2>
              </>
            )}
          </div>
          <div className="overview-grid">
            {loading
              ? [...Array(8)].map((_, i) => (
                  <div key={i} className="overview-card skeleton" style={{ height: '80px' }} />
                ))
              : [1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
                  const card = getACF(`home_overview.card_${n}`);
                  if (!card) return null;
                  return (
                    <Link key={n} className={`overview-card${n === 8 ? ' more' : ''}`} to={card.link || '#'}>
                      <span className="qicon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                          {n === 1 && <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>}
                          {n === 2 && <path d="M3 21h18M4 21V9l8-6 8 6v12M9 21v-6h6v6"/>}
                          {n === 3 && <><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></>}
                          {n === 4 && <><rect x="2" y="7" width="20" height="13" rx="2"/><path d="M16 3h-8v4h8z"/></>}
                          {n === 5 && <><path d="M4 8a2 2 0 100 4v4a2 2 0 002 2h12a2 2 0 002-2v-4a2 2 0 100-4V6a2 2 0 00-2-2H6a2 2 0 00-2 2z"/><path d="M9 4v16" strokeDasharray="2 2"/></>}
                          {n === 6 && <><rect x="6" y="8" width="12" height="10" rx="2"/><circle cx="9.5" cy="13" r="1"/><circle cx="14.5" cy="13" r="1"/><path d="M12 8V5M9 5h6"/></>}
                          {n === 7 && <><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></>}
                          {n === 8 && <path d="M5 12h14M13 6l6 6-6 6"/>}
                        </svg>
                      </span>
                      <div>
                        <h3>{card.title}</h3>
                        <span>{card.description}</span>
                      </div>
                    </Link>
                  );
                })
            }
          </div>
        </div>
      </section>

      {/* ===== BEETPOS ===== */}
      <section className="mini-product bg-alt" id="beetpos">
        <div className="wrap mini-grid">
          <div>
            {loading ? (
              <>
                <Sk w="100px" h="22px" mb="14px" r="20px" />
                <Sk w="70%" h="34px" mb="12px" r="6px" />
                <Sk w="90%" h="18px" mb="28px" />
                <div style={{ display: 'flex', gap: '12px' }}>
                  <Sk w="130px" h="40px" r="8px" />
                  <Sk w="110px" h="40px" r="8px" />
                </div>
              </>
            ) : (
              <>
                <span className="beet-badge" style={{ borderColor: 'var(--line)', color: 'var(--green)' }}>
                  {getACF('home_beetpos.badge')}
                </span>
                <h2>{getACF('home_beetpos.title')}</h2>
                <p>{getACF('home_beetpos.subtitle')}</p>
                <div className="mini-ctas">
                  <a href={getACF('home_beetpos.primary_btn_link') || 'https://backoffice.beetpos.com/auth/login'} target="_blank" rel="noopener" className="btn btn-blue">
                    <span>{getACF('home_beetpos.primary_btn_text')}</span>
                  </a>
                  <Link to="/beetpos" className="btn btn-ghost">{getACF('home_beetpos.secondary_btn_text')}</Link>
                </div>
              </>
            )}
          </div>
          {loading ? (
            <div className="mini-preview skeleton" style={{ minHeight: '140px', borderRadius: '20px' }} />
          ) : (
            // TEMPORARY: Using local video for testing
            // TODO: Switch back to ACF after testing: getACF('home_beetpos.preview_video')
            <div className="mini-preview shadow">
              <video
                src="/assets/beetpos_prev.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="preview-video"
              />
            </div>
          )}
        </div>
      </section>

      {/* ===== BEETTIX ===== */}
      <section className="mini-product" id="beettix">
        <div className="wrap mini-grid">
          <div>
            {loading ? (
              <>
                <Sk w="100px" h="22px" mb="14px" r="20px" />
                <Sk w="70%" h="34px" mb="12px" r="6px" />
                <Sk w="90%" h="18px" mb="28px" />
                <div style={{ display: 'flex', gap: '12px' }}>
                  <Sk w="130px" h="40px" r="8px" />
                  <Sk w="110px" h="40px" r="8px" />
                </div>
              </>
            ) : (
              <>
                <span className="beet-badge" style={{ borderColor: 'var(--line)', color: 'var(--green)' }}>
                  {getACF('home_beettix.badge')}
                </span>
                <h2>{getACF('home_beettix.title')}</h2>
                <p>{getACF('home_beettix.subtitle')}</p>
                <div className="mini-ctas">
                  <a href={getACF('home_beettix.primary_btn_link') || 'https://beetix.id/'} target="_blank" rel="noopener" className="btn btn-blue">
                    <span>{getACF('home_beettix.primary_btn_text')}</span>
                  </a>
                  <Link to="/contact" className="btn btn-ghost">{getACF('home_beettix.secondary_btn_text')}</Link>
                </div>
              </>
            )}
          </div>
          {loading ? (
            <div className="mini-preview skeleton" style={{ minHeight: '240px', borderRadius: '20px' }} />
          ) : (
            // TEMPORARY: Using local video for testing
            // TODO: Switch back to ACF after testing: getACF('home_beettix.preview_video')
            <div className="mini-preview">
              <video
                src="/assets/beettix_prev.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="preview-video"
              />
            </div>
          )}
        </div>
      </section>

      {/* ===== BLOG HIGHLIGHT ===== */}
      <section className="pad bg-alt">
        <div className="wrap">
          <div className="blog-highlight-head">
            <div>
              {loading ? (
                <>
                  <Sk w="80px" h="13px" mb="14px" />
                  <Sk w="50%" h="28px" r="6px" />
                </>
              ) : (
                <>
                  <span className="eyebrow">{getACF('home_blog_highlight.section_eyebrow')}</span>
                  <h2 style={{ marginTop: '14px', fontSize: 'clamp(24px,3vw,34px)' }}>
                    {getACF('home_blog_highlight.section_title')}
                  </h2>
                </>
              )}
            </div>
            <Link to={getACF('home_blog_highlight.cta_link') || '/insights'} className="btn btn-ghost">
              {getACF('home_blog_highlight.cta_text') || t('blog_highlight_cta')}
            </Link>
          </div>

          <div className="insight-grid">
            {loading
              ? [...Array(3)].map((_, i) => (
                  <div key={i} className="insight-card skeleton" style={{ height: '140px' }} />
                ))
              : (() => {
                  const blogCards = getACF('home_blog_highlight.blog_cards');
                  if (!blogCards || !Array.isArray(blogCards) || blogCards.length === 0) {
                    return (
                      <p style={{ color: 'var(--muted)', gridColumn: '1/-1' }}>No blog posts yet</p>
                    );
                  }
                  return blogCards.map((card, idx) => {
                    const title = getACF(`home_blog_highlight.blog_cards.${idx}.blog_title`);
                    const image = getACF(`home_blog_highlight.blog_cards.${idx}.blog_image`);
                    const badge = getACF(`home_blog_highlight.blog_cards.${idx}.blog_badge`);
                    
                    // Get image URL from mediaUrls state
                    let imageUrl = null;
                    if (image) {
                      if (typeof image === 'string' && /^\d+$/.test(image)) {
                        imageUrl = mediaUrls[image] || null;
                      } else if (typeof image === 'string') {
                        imageUrl = image;
                      } else if (image?.url) {
                        imageUrl = image.url;
                      }
                    }
                    
                    return (
                      <div key={idx} className="insight-card">
                        {imageUrl && (
                          <div className="img-wrapper">
                            <img src={imageUrl} alt={title || 'Blog image'} />
                          </div>
                        )}
                        <div className="card-content">
                          {badge && <span className="insight-badge">{badge}</span>}
                          <h2>{title}</h2>
                        </div>
                      </div>
                    );
                  });
                })()
            }
          </div>
        </div>
      </section>
    </>
  );
}
