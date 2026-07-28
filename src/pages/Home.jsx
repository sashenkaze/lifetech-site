import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { HOME_I18N } from '../data/i18n';
import { useState, useEffect } from 'react';

export default function Home() {
  const { lang } = useApp();
  const t = (key) => HOME_I18N[lang]?.[key] ?? key;

  // ========== WORDPRESS API INTEGRATION ==========
  const [wpData, setWpData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        // Tentukan slug berdasarkan bahasa
        const slug = lang === 'en' ? 'home-en' : 'home';
        const apiUrl = `http://localhost/wordpress/wp-json/wp/v2/pages?slug=${slug}&_embed`;
        
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error('Failed to fetch');
        
        const data = await response.json();
        if (data && data.length > 0) {
          const pageData = data[0];
          
          // Fetch post details untuk blog highlight
          if (pageData.acf?.home_blog_highlight) {
            const { post_1, post_2, post_3 } = pageData.acf.home_blog_highlight;
            const posts = [];
            
            // Fetch each post detail
            if (post_1) {
              const postRes1 = await fetch(`http://localhost/wordpress/wp-json/wp/v2/posts/${post_1}`);
              if (postRes1.ok) {
                const postData1 = await postRes1.json();
                posts.push(postData1);
              }
            }
            
            if (post_2) {
              const postRes2 = await fetch(`http://localhost/wordpress/wp-json/wp/v2/posts/${post_2}`);
              if (postRes2.ok) {
                const postData2 = await postRes2.json();
                posts.push(postData2);
              }
            }
            
            if (post_3) {
              const postRes3 = await fetch(`http://localhost/wordpress/wp-json/wp/v2/posts/${post_3}`);
              if (postRes3.ok) {
                const postData3 = await postRes3.json();
                posts.push(postData3);
              }
            }
            
            // Merge post data ke ACF
            pageData.acf.home_blog_highlight.blog_posts = posts;
          }
          
          setWpData(pageData);
        }
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
        console.error('WordPress API Error:', err);
      }
    };

    fetchHomeData();
  }, [lang]); // Re-fetch saat bahasa berubah

  // Helper untuk ambil ACF field
  const getACF = (fieldPath) => {
    if (!wpData || !wpData.acf) return null;
    const keys = fieldPath.split('.');
    let value = wpData.acf;
    for (const key of keys) {
      if (value && typeof value === 'object') {
        value = value[key];
      } else {
        return null;
      }
    }
    return value;
  };

  // ========== DEBUG: Console log untuk cek struktur data ==========
  useEffect(() => {
    if (wpData) {
      console.log('=== WORDPRESS DATA ===');
      console.log('Full data:', wpData);
      console.log('ACF fields:', wpData.acf);
      console.log('home_overview:', wpData.acf.home_overview);
      console.log('home_beetpos:', wpData.acf.home_beetpos);
      console.log('home_beettix:', wpData.acf.home_beettix);
      console.log('home_blog_highlight:', wpData.acf.home_blog_highlight);
      console.log('Card 1:', getACF('home_overview.card_1'));
      console.log('Card 2:', getACF('home_overview.card_2'));
      console.log('Post 1:', getACF('home_blog_highlight.post_1'));
      console.log('Post 2:', getACF('home_blog_highlight.post_2'));
      console.log('Post 3:', getACF('home_blog_highlight.post_3'));
      console.log('Blog Posts (fetched):', getACF('home_blog_highlight.blog_posts'));
    }
  }, [wpData]);
  // ========== END DEBUG ==========
  // ========== END WORDPRESS API INTEGRATION ==========

  // Loading state
  if (loading) {
    return (
      <div style={{ padding: '100px 20px', textAlign: 'center' }}>
        <p>Loading content from WordPress...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div style={{ padding: '100px 20px', textAlign: 'center', color: 'red' }}>
        <p>Error: {error}</p>
        <p>Check console for details</p>
      </div>
    );
  }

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
          {/* ========== WORDPRESS DATA ========== */}
          <span className="eyebrow">{getACF('home_hero.hero_eyebrow') || t('hero_eyebrow')}</span>
          <h1 dangerouslySetInnerHTML={{ __html: getACF('home_hero.hero_title_html') || t('hero_title_html') }} />
          <p className="lead">{getACF('home_hero.hero_lead') || t('hero_lead')}</p>
          {/* ========== END WORDPRESS DATA ========== */}

          {/* ========== HARDCODED (ORIGINAL - COMMENTED) ========== 
          <span className="eyebrow">{t('hero_eyebrow')}</span>
          <h1 dangerouslySetInnerHTML={{ __html: t('hero_title_html') }} />
          <p className="lead">{t('hero_lead')}</p>
          ========== END HARDCODED ========== */}

          <div className="hero-ctas">
            <Link to="/solutions" className="btn btn-primary">
              <span>{getACF('home_hero.hero_cta1') || t('hero_cta1')}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </Link>
            <Link to="/contact" className="btn btn-ghost">{getACF('home_hero.hero_cta2') || t('hero_cta2')}</Link>
          </div>
        </div>
      </section>

      {/* QUICK SOLUTION OVERVIEW */}
      <section className="pad" aria-label="Quick solution overview">
        <div className="wrap">
          <div className="sec-head">
            {/* ========== WORDPRESS DATA ========== */}
            <span className="eyebrow">{getACF('home_overview.section_eyebrow') || t('overview_eyebrow')}</span>
            <h2>{getACF('home_overview.section_title') || t('overview_title')}</h2>
            {/* ========== END WORDPRESS DATA ========== */}

            {/* ========== HARDCODED (ORIGINAL - COMMENTED) ========== 
            <span className="eyebrow">{t('overview_eyebrow')}</span>
            <h2>{t('overview_title')}</h2>
            ========== END HARDCODED ========== */}
          </div>
          <div className="overview-grid">
            {/* ========== WORDPRESS DATA (CARDS 1-8) ========== */}
            {[1, 2, 3, 4, 5, 6, 7, 8].map((cardNum) => {
              const card = getACF(`home_overview.card_${cardNum}`);
              if (!card) return null;
              
              return (
                <Link key={cardNum} className={`overview-card ${cardNum === 8 ? 'more' : ''}`} to={card.link || '#'}>
                  <span className="qicon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      {cardNum === 1 && <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>}
                      {cardNum === 2 && <><path d="M3 21h18M4 21V9l8-6 8 6v12M9 21v-6h6v6"/></>}
                      {cardNum === 3 && <><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></>}
                      {cardNum === 4 && <><rect x="2" y="7" width="20" height="13" rx="2"/><path d="M16 3h-8v4h8z"/></>}
                      {cardNum === 5 && <><path d="M4 8a2 2 0 100 4v4a2 2 0 002 2h12a2 2 0 002-2v-4a2 2 0 100-4V6a2 2 0 00-2-2H6a2 2 0 00-2 2z"/><path d="M9 4v16" strokeDasharray="2 2"/></>}
                      {cardNum === 6 && <><rect x="6" y="8" width="12" height="10" rx="2"/><circle cx="9.5" cy="13" r="1"/><circle cx="14.5" cy="13" r="1"/><path d="M12 8V5M9 5h6"/></>}
                      {cardNum === 7 && <><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></>}
                      {cardNum === 8 && <><path d="M5 12h14M13 6l6 6-6 6"/></>}
                    </svg>
                  </span>
                  <div>
                    <h3>{card.title}</h3>
                    <span>{card.description}</span>
                  </div>
                </Link>
              );
            })}
            {/* ========== END WORDPRESS DATA (CARDS) ========== */}

            {/* ========== HARDCODED (ORIGINAL - COMMENTED) ========== 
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
            ========== END HARDCODED ========== */}
          </div>
        </div>
      </section>

      {/* BEETPOS */}
      <section className="mini-product bg-alt" id="beetpos">
        <div className="wrap mini-grid">
          <div>
            {/* ========== WORDPRESS DATA ========== */}
            <span className="beet-badge" style={{borderColor:'var(--line)', color:'var(--green)'}}>{getACF('home_beetpos.badge') || t('mini_beetpos_badge')}</span>
            <h2>{getACF('home_beetpos.title') || t('mini_beetpos_title')}</h2>
            <p>{getACF('home_beetpos.subtitle') || t('mini_beetpos_sub')}</p>
            {/* ========== END WORDPRESS DATA ========== */}

            {/* ========== HARDCODED (ORIGINAL - COMMENTED) ========== 
            <span className="beet-badge" style={{borderColor:'var(--line)', color:'var(--green)'}}>{t('mini_beetpos_badge')}</span>
            <h2>{t('mini_beetpos_title')}</h2>
            <p>{t('mini_beetpos_sub')}</p>
            ========== END HARDCODED ========== */}

            <div className="mini-ctas">
              <a href={getACF('home_beetpos.primary_btn_link') || 'https://beetpos.lifetech.co.id/login'} target="_blank" rel="noopener" className="btn btn-blue">
                <span>{getACF('home_beetpos.primary_btn_text') || t('beetpos_login')}</span>
              </a>
              <Link to="/beetpos" className="btn btn-ghost">{getACF('home_beetpos.secondary_btn_text') || t('mini_learn_more')}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* BEETTIX */}
      <section className="mini-product" id="beettix">
        <div className="wrap mini-grid">
          <div>
            {/* ========== WORDPRESS DATA ========== */}
            <span className="beet-badge" style={{borderColor:'var(--line)', color:'var(--green)'}}>{getACF('home_beettix.badge') || t('mini_beettix_badge')}</span>
            <h2>{getACF('home_beettix.title') || t('mini_beettix_title')}</h2>
            <p>{getACF('home_beettix.subtitle') || t('mini_beettix_sub')}</p>
            {/* ========== END WORDPRESS DATA ========== */}

            {/* ========== HARDCODED (ORIGINAL - COMMENTED) ========== 
            <span className="beet-badge" style={{borderColor:'var(--line)', color:'var(--green)'}}>{t('mini_beettix_badge')}</span>
            <h2>{t('mini_beettix_title')}</h2>
            <p>{t('mini_beettix_sub')}</p>
            ========== END HARDCODED ========== */}

            <div className="mini-ctas">
              <a href={getACF('home_beettix.primary_btn_link') || 'https://beettix.lifetech.co.id/login'} target="_blank" rel="noopener" className="btn btn-blue">
                <span>{getACF('home_beettix.primary_btn_text') || t('beettix_login')}</span>
              </a>
              <Link to="/contact" className="btn btn-ghost">{getACF('home_beettix.secondary_btn_text') || t('mini_contact_sales')}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* BLOG HIGHLIGHT */}
      <section className="pad bg-alt">
        <div className="wrap">
          <div className="blog-highlight-head">
            <div>
              {/* ========== WORDPRESS DATA ========== */}
              <span className="eyebrow">{getACF('home_blog_highlight.section_eyebrow') || t('insights_eyebrow')}</span>
              <h2 style={{marginTop:'14px', fontSize:'clamp(24px,3vw,34px)'}}>{getACF('home_blog_highlight.section_title') || t('blog_highlight_title')}</h2>
              {/* ========== END WORDPRESS DATA ========== */}

              {/* ========== HARDCODED (ORIGINAL - COMMENTED) ========== 
              <span className="eyebrow">{t('insights_eyebrow')}</span>
              <h2 style={{marginTop:'14px', fontSize:'clamp(24px,3vw,34px)'}}>{t('blog_highlight_title')}</h2>
              ========== END HARDCODED ========== */}
            </div>
            <Link to={getACF('home_blog_highlight.cta_link') || '/insights'} className="btn btn-ghost">{getACF('home_blog_highlight.cta_text') || t('blog_highlight_cta')}</Link>
          </div>
          <div className="insight-grid">
            {/* ========== WORDPRESS DATA (POSTS 1-3) ========== */}
            {getACF('home_blog_highlight.blog_posts')?.map((post, index) => (
              <div key={index} className="insight-card">
                <span className="insight-badge">{t('insights_badge')}</span>
                <h3>{post.title?.rendered || post.title}</h3>
              </div>
            ))}
            {/* ========== END WORDPRESS DATA (POSTS) ========== */}

            {/* ========== HARDCODED (ORIGINAL - COMMENTED) ========== 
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
            ========== END HARDCODED ========== */}
          </div>
        </div>
      </section>
    </>
  );
}
