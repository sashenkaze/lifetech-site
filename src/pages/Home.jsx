import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useState, useEffect, useCallback } from 'react';

const WP_BASE = import.meta.env.VITE_WP_BASE;

// Helper decode HTML entities (fix & dari WP API)
function decodeHTML(str) {
  if (!str) return '';
  const txt = document.createElement('textarea');
  txt.innerHTML = str;
  return txt.value;
}

async function fetchHomePage(langCode) {
  const slug = langCode === 'en' ? 'home-en' : 'home';
  const res = await fetch(`${WP_BASE}/pages?slug=${slug}&_fields=acf&t=${Date.now()}`);
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${slug}`);
  const data = await res.json();
  if (!data?.length) throw new Error(`Page "${slug}" not found`);
  return data[0];
}

// Cache hasil resolve media/video di localStorage agar kunjungan berikutnya
// tidak perlu menunggu fetch /media/{id} lagi — video langsung muncul.
const MEDIA_CACHE_KEY = 'lifetech_media_cache_v1';
const MEDIA_CACHE_TTL = 24 * 60 * 60 * 1000; // 24 jam

function readMediaCache() {
  try {
    const raw = localStorage.getItem(MEDIA_CACHE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || !data.ts || Date.now() - data.ts > MEDIA_CACHE_TTL) return null;
    return data;
  } catch {
    return null;
  }
}

function writeMediaCache(urlMap, videoMap, failedMap) {
  try {
    localStorage.setItem(MEDIA_CACHE_KEY, JSON.stringify({ urlMap, videoMap, failedMap, ts: Date.now() }));
  } catch {
    // localStorage tidak tersedia (private mode) — abaikan
  }
}

// Kumpulkan semua attachment ID (blog image + preview video) dari satu ACF data.
// Dipakai untuk prefetch media KEDUA bahasa sekaligus, sehingga saat toggle
// bahasa media tidak fetch ulang / tidak loading lagi.
function collectMediaIds(acfData) {
  const ids = [];
  if (!acfData || typeof acfData !== 'object') return ids;

  const blogCards = acfData?.home_blog_highlight?.blog_cards;
  if (Array.isArray(blogCards)) {
    blogCards.forEach(card => {
      if (card && card.blog_image && /^\d+$/.test(String(card.blog_image))) {
        ids.push(String(card.blog_image));
      }
    });
  }

  ['home_beetpos', 'home_beettix'].forEach(section => {
    const raw = acfData?.[section]?.preview_video;
    if (raw && /^\d+$/.test(String(raw))) ids.push(String(raw));
  });

  return ids;
}

export default function Home() {
  const { lang } = useApp();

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

  // State for media URLs — init dari cache agar kunjungan berikutnya instan
  const [mediaUrls, setMediaUrls] = useState(() => readMediaCache()?.urlMap || {});
  const [videoUrls, setVideoUrls] = useState(() => readMediaCache()?.videoMap || {});
  const [videoFailed, setVideoFailed] = useState(() => readMediaCache()?.failedMap || {});
  const [wpVideoPreloaded, setWpVideoPreloaded] = useState({});

  // Fetch media + video URLs from WordPress untuk KEDUA bahasa sekaligus.
  // Prefetch ini hanya berjalan sekali saat halaman dimuat (wpBoth terisi).
  // Dengan begini, saat toggle bahasa media id/en sudah ter-resolve semua —
  // blog image & video tidak loading ulang / tidak muncul skeleton lagi.
  useEffect(() => {
    if (!wpBoth.id || !wpBoth.en) return;

    const mediaIds = [];
    ['id', 'en'].forEach(key => {
      collectMediaIds(wpBoth[key]?.acf).forEach(id => mediaIds.push(id));
    });

    const uniqueIds = [...new Set(mediaIds)];
    if (uniqueIds.length === 0) return;

    // Jika cache masih fresh dan sudah mencakup semua ID yang dibutuhkan,
    // langsung isi state dari cache — lewati fetch jaringan.
    const cache = readMediaCache();
    if (cache && uniqueIds.every(id => cache.urlMap[id])) {
      setMediaUrls(cache.urlMap);
      setVideoUrls(cache.videoMap);
      setVideoFailed(cache.failedMap);
      return;
    }

    const fetchAll = async () => {
      try {
        const mediaPromises = uniqueIds.map(id =>
          fetch(`${WP_BASE}/media/${id}?t=${Date.now()}`)
            .then(res => res.ok ? res.json() : null)
            .catch(() => null)
        );

        const mediaData = await Promise.all(mediaPromises);

        const urlMap = {};
        const videoMap = {};
        const failedMap = {};
        uniqueIds.forEach((id, idx) => {
          const media = mediaData[idx];
          if (media && media.source_url) {
            urlMap[id] = media.source_url;
            if (media.mime_type && media.mime_type.startsWith('video/')) {
              videoMap[id] = media.source_url;
            } else {
              failedMap[id] = true;
            }
          } else {
            failedMap[id] = true;
          }
        });

        setMediaUrls(prev => ({ ...prev, ...urlMap }));
        setVideoUrls(prev => ({ ...prev, ...videoMap }));
        setVideoFailed(prev => ({ ...prev, ...failedMap }));
        writeMediaCache(
          { ...readMediaCache()?.urlMap, ...urlMap },
          { ...readMediaCache()?.videoMap, ...videoMap },
          { ...readMediaCache()?.failedMap, ...failedMap }
        );
      } catch (err) {
        console.error('[Home] Error fetching media:', err);
      }
    };

    fetchAll();
  }, [wpBoth]);

  // Preload video WP secara hidden setelah URL tersedia, supaya swap dari
  // fallback lokal → video WP terjadi tanpa jeda loading (tanpa kedip).
  useEffect(() => {
    const ids = Object.keys(videoUrls);
    if (ids.length === 0) return;

    let cancelled = false;
    ids.forEach(id => {
      if (wpVideoPreloaded[id]) return;
      const url = videoUrls[id];
      const v = document.createElement('video');
      v.preload = 'auto';
      v.muted = true;
      v.playsInline = true;
      v.src = url;
      const done = (ok) => {
        if (!cancelled && ok) {
          setWpVideoPreloaded(prev => (prev[id] ? prev : { ...prev, [id]: true }));
        }
      };
      v.oncanplaythrough = () => done(true);
      v.onerror = () => done(false);
      setTimeout(() => done(false), 8000);
    });

    return () => { cancelled = true; };
  }, [videoUrls, wpVideoPreloaded]);

  // Skeleton inline sederhana
  const Sk = ({ w = '100%', h = '20px', mb = '0', r = '4px' }) => (
    <div className="skeleton" style={{ width: w, height: h, marginBottom: mb, borderRadius: r }} />
  );

  if (error) {
    return (
      <section className="pad">
        <div className="wrap" style={{ textAlign: 'center', paddingTop: '80px' }}>
          <p style={{ color: 'var(--muted)' }}>Gagal memuat konten. Silakan refresh.</p>
        </div>
      </section>
    );
  }

  // Get video URLs from ACF with fallback to local.
  // ACF file field may return: numeric attachment ID, full URL, or object.
  // A raw numeric ID must be resolved to its real /media/{id} URL, otherwise the
  // browser requests http://localhost:5173/{id} (the SPA) and the video never loads.
  // Resolve video URL. Returns { url, source }:
  // - source 'local'   → fallback lokal, tampil instan
  // - source 'wp'      → URL WP final (sudah di-preload, swap tanpa jeda)
  // - source 'pending' → fallback lokal tampil dulu; video WP sedang di-resolve
  //                      / di-preload, lalu di-swap otomatis tanpa kedip.
  const resolveVideo = useCallback((key, fallback) => {
    const raw = getACF(key);
    if (!raw) return { url: fallback, source: 'local' };

    if (typeof raw === 'object' && raw !== null) {
      if (raw.url) return { url: raw.url, source: 'wp' };
      if (raw.ID) {
        const id = String(raw.ID);
        if (videoUrls[id] && wpVideoPreloaded[id]) return { url: videoUrls[id], source: 'wp' };
        if (videoUrls[id]) return { url: fallback, source: 'pending' };
        if (videoFailed[id]) return { url: fallback, source: 'local' };
        return { url: fallback, source: 'pending' };
      }
      return { url: fallback, source: 'local' };
    }

    const str = String(raw);
    if (/^https?:\/\//i.test(str)) return { url: raw, source: 'wp' };
    if (/^\d+$/.test(str)) {
      if (videoUrls[str] && wpVideoPreloaded[str]) return { url: videoUrls[str], source: 'wp' };
      if (videoUrls[str]) return { url: fallback, source: 'pending' };
      if (videoFailed[str]) return { url: fallback, source: 'local' };
      return { url: fallback, source: 'pending' };
    }

    return { url: fallback, source: 'local' };
  }, [getACF, videoUrls, videoFailed, wpVideoPreloaded]);

  const beetposVideo = resolveVideo('home_beetpos.preview_video', '/assets/beetpos_prev.mp4');
  const beettixVideo = resolveVideo('home_beettix.preview_video', '/assets/beettix_prev.mp4');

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
              <span className="eyebrow">{decodeHTML(getACF('home_hero.hero_eyebrow'))}</span>
              <h1 dangerouslySetInnerHTML={{ __html: decodeHTML(getACF('home_hero.hero_title_html')) }} />
              <p className="lead">{decodeHTML(getACF('home_hero.hero_lead'))}</p>
              <div className="hero-ctas">
                <Link to="/solutions" className="btn btn-primary">
                  <span>{decodeHTML(getACF('home_hero.hero_cta1'))}</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                </Link>
                <Link to="/contact" className="btn btn-ghost">{decodeHTML(getACF('home_hero.hero_cta2'))}</Link>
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
                <span className="eyebrow">{decodeHTML(getACF('home_overview.section_eyebrow'))}</span>
                <h2>{decodeHTML(getACF('home_overview.section_title'))}</h2>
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
                        <h3>{decodeHTML(card.title)}</h3>
                        <span>{decodeHTML(card.description)}</span>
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
                  {decodeHTML(getACF('home_beetpos.badge'))}
                </span>
                <h2>{decodeHTML(getACF('home_beetpos.title'))}</h2>
                <p>{decodeHTML(getACF('home_beetpos.subtitle'))}</p>
                <div className="mini-ctas">
                  <a href={getACF('home_beetpos.primary_btn_link') || 'https://backoffice.beetpos.com/auth/login'} target="_blank" rel="noopener" className="btn btn-blue">
                    <span>{decodeHTML(getACF('home_beetpos.primary_btn_text'))}</span>
                  </a>
                  <Link to="/beetpos" className="btn btn-ghost">{decodeHTML(getACF('home_beetpos.secondary_btn_text'))}</Link>
                </div>
              </>
            )}
          </div>
          {loading ? (
            <div className="mini-preview skeleton" style={{ minHeight: '140px', borderRadius: '20px' }} />
          ) : (
            <div className="mini-preview shadow">
              <video
                src={beetposVideo.url}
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
                  {decodeHTML(getACF('home_beettix.badge'))}
                </span>
                <h2>{decodeHTML(getACF('home_beettix.title'))}</h2>
                <p>{decodeHTML(getACF('home_beettix.subtitle'))}</p>
                <div className="mini-ctas">
                  <a href={getACF('home_beettix.primary_btn_link') || 'https://beetix.id/'} target="_blank" rel="noopener" className="btn btn-blue">
                    <span>{decodeHTML(getACF('home_beettix.primary_btn_text'))}</span>
                  </a>
                  <Link to="/contact" className="btn btn-ghost">{decodeHTML(getACF('home_beettix.secondary_btn_text'))}</Link>
                </div>
              </>
            )}
          </div>
          {loading ? (
            <div className="mini-preview skeleton" style={{ minHeight: '240px', borderRadius: '20px' }} />
          ) : (
            <div className="mini-preview">
              <video
                src={beettixVideo.url}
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
                  <span className="eyebrow">{decodeHTML(getACF('home_blog_highlight.section_eyebrow'))}</span>
                  <h2 style={{ marginTop: '14px', fontSize: 'clamp(24px,3vw,34px)' }}>
                    {decodeHTML(getACF('home_blog_highlight.section_title'))}
                  </h2>
                </>
              )}
            </div>
            <Link to={getACF('home_blog_highlight.cta_link') || '/insights'} className="btn btn-ghost">
              {decodeHTML(getACF('home_blog_highlight.cta_text'))}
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
                    const title = decodeHTML(getACF(`home_blog_highlight.blog_cards.${idx}.blog_title`));
                    const image = getACF(`home_blog_highlight.blog_cards.${idx}.blog_image`);
                    const badge = decodeHTML(getACF(`home_blog_highlight.blog_cards.${idx}.blog_badge`));
                    
                    // Resolve image URL — behavior sama dengan video:
                    // - numeric ID belum di-resolve → skeleton placeholder tampil
                    //   (img-wrapper selalu dirender, tidak ada layout shift)
                    // - sudah di-resolve / full URL / object.url → <img> langsung
                    let imageUrl = null;
                    let imagePending = false;
                    if (image) {
                      if (typeof image === 'string' && /^\d+$/.test(image)) {
                        if (mediaUrls[image]) {
                          imageUrl = mediaUrls[image];
                        } else {
                          imagePending = true;
                        }
                      } else if (typeof image === 'string') {
                        imageUrl = image;
                      } else if (image?.url) {
                        imageUrl = image.url;
                      }
                    }
                    
                    return (
                      <div key={idx} className="insight-card">
                        {image && (
                          <div className="img-wrapper">
                            {imagePending ? (
                              <div className="skeleton" style={{ width: '100%', height: '100%', borderRadius: 0 }} />
                            ) : (
                              <img src={imageUrl} alt={title || 'Blog image'} />
                            )}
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