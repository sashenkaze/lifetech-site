import { useState, useEffect, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { INSIGHTS_I18N } from '../data/i18n';

const WP_BASE = 'http://localhost/wordpress/wp-json/wp/v2';

async function fetchInsightsPage(langCode) {
  const slug = langCode === 'en' ? 'insights-en' : 'insights';
  const res = await fetch(`${WP_BASE}/pages?slug=${slug}&_fields=acf`);
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${slug}`);
  const data = await res.json();
  if (!data?.length) throw new Error(`Page "${slug}" not found`);
  return data[0];
}

export default function Insights() {
  const { lang } = useApp();
  const t = useCallback((key) => INSIGHTS_I18N[lang]?.[key] ?? key, [lang]);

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

  // State for media URLs
  const [mediaUrls, setMediaUrls] = useState({});

  // Fetch media URLs from WordPress
  useEffect(() => {
    const fetchMediaUrls = async () => {
      const blogCards = getACF('blog_cards');
      if (!blogCards || !Array.isArray(blogCards)) return;

      const mediaIds = blogCards
        .map(card => card.card_image)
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
        console.log('[Insights] Media URLs loaded:', urlMap);
      } catch (err) {
        console.error('[Insights] Error fetching media:', err);
      }
    };

    fetchMediaUrls();
  }, [acf, getACF]);

  // Debug console
  useEffect(() => {
    if (acf) {
      console.log('[Insights] ACF Data:', acf);
      console.log('[Insights] blog_cards:', getACF('blog_cards'));
      
      // Detailed logging for each card
      const blogCards = getACF('blog_cards');
      if (blogCards && Array.isArray(blogCards)) {
        console.log('[Insights] Number of cards:', blogCards.length);
        blogCards.forEach((card, idx) => {
          console.log(`[Insights] Card ${idx}:`, card);
          console.log(`[Insights] Card ${idx} title:`, getACF(`blog_cards.${idx}.card_title`));
          console.log(`[Insights] Card ${idx} image:`, getACF(`blog_cards.${idx}.card_image`));
          console.log(`[Insights] Card ${idx} badge:`, getACF(`blog_cards.${idx}.card_badge`));
        });
      }
    }
  }, [acf, getACF]);

  // Skeleton helper
  const Sk = ({ w = '100%', h = '18px', mb = '0', r = '4px' }) => (
    <div className="skeleton" style={{ width: w, height: h, marginBottom: mb, borderRadius: r }} />
  );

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

                  console.log(`[Insights] Rendering card ${idx}:`, { title, image, badge });
                  console.log(`[Insights] Image type:`, typeof image);
                  console.log(`[Insights] Image keys:`, image ? Object.keys(image) : 'null');
                  console.log(`[Insights] Image.url:`, image?.url);
                  console.log(`[Insights] Image.ID:`, image?.ID);

                  // Get image URL from mediaUrls state or construct it
                  let imageUrl = null;
                  if (image) {
                    if (typeof image === 'string' && /^\d+$/.test(image)) {
                      // Use fetched media URL
                      imageUrl = mediaUrls[image] || null;
                      console.log(`[Insights] Using media URL for ${image}:`, imageUrl);
                    } else if (typeof image === 'string') {
                      // Direct URL
                      imageUrl = image;
                    } else if (image?.url) {
                      // File Array
                      imageUrl = image.url;
                    }
                  }
                  console.log(`[Insights] Final imageUrl:`, imageUrl);

                  return (
                    <div className="insight-card">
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
  );
}
