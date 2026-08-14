import { useState, useEffect, useCallback } from 'react';
import { useApp } from '../context/AppContext';

const WP_BASE = import.meta.env.VITE_WP_BASE;

async function fetchInsightsPage(langCode) {
  const slug = langCode === 'en' ? 'insights-en' : 'insights';
  const res = await fetch(`${WP_BASE}/pages?slug=${slug}&_fields=acf&t=${Date.now()}`);
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${slug}`);
  const data = await res.json();
  if (!data?.length) throw new Error(`Page "${slug}" not found`);
  return data[0];
}

// Cache hasil resolve media di localStorage agar kunjungan berikutnya
// tidak perlu menunggu fetch /media/{id} lagi — gambar langsung muncul.
const MEDIA_CACHE_KEY = 'lifetech_insights_media_cache_v1';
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

function writeMediaCache(urlMap) {
  try {
    localStorage.setItem(MEDIA_CACHE_KEY, JSON.stringify({ urlMap, ts: Date.now() }));
  } catch {
    // localStorage tidak tersedia (private mode) — abaikan
  }
}

// Kumpulkan semua attachment ID (card_image) dari satu ACF data.
// Dipakai untuk prefetch media KEDUA bahasa sekaligus, sehingga saat toggle
// bahasa gambar tidak fetch ulang / tidak loading lagi.
function collectMediaIds(acfData) {
  const ids = [];
  if (!acfData || typeof acfData !== 'object') return ids;

  const blogCards = acfData?.blog_cards;
  if (Array.isArray(blogCards)) {
    blogCards.forEach(card => {
      if (card && card.card_image && /^\d+$/.test(String(card.card_image))) {
        ids.push(String(card.card_image));
      }
    });
  }

  return ids;
}

export default function Insights() {
  const { lang } = useApp();

  // ========== WordPress CMS State ==========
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
          fetchInsightsPage('id'),
          fetchInsightsPage('en'),
        ]);
        if (!cancelled) {
          setWpBoth({ id: idData, en: enData });
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
          console.error('[Insights] WP fetch error:', err);
        }
      }
    };
    fetchBoth();
    return () => { cancelled = true; };
  }, []);

  const acf = wpBoth[lang]?.acf ?? null;
  const getACF = useCallback((key) => {
    if (!acf) return null;
    const parts = key.split('.');
    let result = acf;
    for (const part of parts) {
      if (result == null) return null;
      result = result[part];
    }
    return result ?? null;
  }, [acf]);

  // State for media URLs — init dari cache agar kunjungan berikutnya instan
  const [mediaUrls, setMediaUrls] = useState(() => readMediaCache()?.urlMap || {});

  // Fetch media URLs dari WordPress untuk KEDUA bahasa sekaligus.
  // Prefetch ini hanya berjalan sekali saat halaman dimuat (wpBoth terisi).
  // Dengan begini, saat toggle bahasa media id/en sudah ter-resolve semua —
  // gambar blog tidak loading ulang / tidak muncul skeleton lagi.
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
        uniqueIds.forEach((id, idx) => {
          const media = mediaData[idx];
          if (media && media.source_url) {
            urlMap[id] = media.source_url;
          }
        });

        setMediaUrls(prev => ({ ...prev, ...urlMap }));
        writeMediaCache({ ...readMediaCache()?.urlMap, ...urlMap });
      } catch (err) {
        console.error('[Insights] Error fetching media:', err);
      }
    };

    fetchAll();
  }, [wpBoth]);

  // Skeleton helper
  const Sk = ({ w = '100%', h = '18px', mb = '0', r = '4px' }) => (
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

  return (
    <section className="pad">
      <div className="wrap">
        <div className="sec-head">
          {loading ? (
            <>
              <Sk w="80px" h="13px" mb="14px" />
              <Sk w="70%" h="40px" mb="0" r="6px" />
            </>
          ) : (
            <>
              <span className="eyebrow">{getACF('insights_eyebrow')}</span>
              <h1>{getACF('insights_title')}</h1>
            </>
          )}
        </div>

        <div className="insight-grid">
          {loading
            ? [...Array(3)].map((_, i) => (
                <div key={i} className="insight-card skeleton" style={{ height: '160px' }} />
              ))
            : (() => {
                const blogCards = getACF('blog_cards');
                if (!blogCards || !Array.isArray(blogCards) || blogCards.length === 0) {
                  return (
                    <p style={{ color: 'var(--muted)', gridColumn: '1/-1' }}>No blog posts yet</p>
                  );
                }
                return blogCards.map((card, idx) => {
                  const title = getACF(`blog_cards.${idx}.card_title`);
                  const image = getACF(`blog_cards.${idx}.card_image`);
                  const badge = getACF(`blog_cards.${idx}.card_badge`);

                  // Resolve image URL — behavior sama dengan video di Home:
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
  );
}