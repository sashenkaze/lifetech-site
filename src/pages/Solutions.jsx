import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { SOLUTIONS_I18N } from '../data/i18n';
import { SERVICE_MGMT } from '../data/solutions';

// ========== WORDPRESS API INTEGRATION ==========
// Endpoint: GET /wp-json/wp/v2/pages?slug=solutions   (Bahasa Indonesia)
//           GET /wp-json/wp/v2/pages?slug=solutions-en (Bahasa Inggris)
//
// ACF Field Group: "Solutions Fields" (Enhanced Repeater plugin compatible)
//
// STRUCTURE (Non-nested - 6 Groups, each with Enhanced Repeater):
// ┌────────────────────────────────────────────────────────────┐
// │ section_eyebrow      (Text)                               │
// │ section_title        (Text)                               │
// │ section_sub          (Text Area)                          │
// │                                                            │
// │ banking_solution     (Group)                              │
// │   ├── category_title (Text)                               │
// │   └── cards (Enhanced Repeater)                           │
// │       └── card_title (Text)                               │
// │                                                            │
// │ multifinance_solution (Group) - same structure            │
// │ insurance_solution (Group) - same structure               │
// │ regtech_solution (Group) - same structure                 │
// │ blockchain_solution (Group) - same structure              │
// │ enterprise_solution (Group) - same structure              │
// └────────────────────────────────────────────────────────────┘
//
// Polylang: 2 halaman terpisah per bahasa (solutions vs solutions-en).
// Enhanced Repeater menyimpan data sebagai object { numericKey: { field: value } }
//
// NOTE: Struktur ini mirip dengan static HTML solutions di lifetech-site-html/solutions.html
// - Category hanya punya: key, title (dari category_title)
// - Items hanya punya: name (dari card_title)
// - Tidak ada: category_description, card_short_description, slug, badge, cta_text, thumbnail_image

// const WP_BASE = 'http://localhost/wordpress/wp-json/wp/v2';
const WP_BASE = import.meta.env.VITE_WP_BASE;

// Category configuration: maps ACF group keys to display data
const CATEGORY_CONFIG = [
  { key: 'banking', groupKey: 'banking_solution' },
  { key: 'multifinance', groupKey: 'multifinance_solution' },
  { key: 'insurance', groupKey: 'insurance_solution' },
  { key: 'regtech', groupKey: 'regtech_solution' },
  { key: 'blockchain', groupKey: 'blockchain_solution' },
  { key: 'enterprise', groupKey: 'enterprise_solution' }
];

function toSlug(name) {
  return name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

// Enhanced Repeater menyimpan sub-repeater sebagai object { numericKey: { field_xxx: val } }
// Fungsi ini mengubahnya ke array biasa
function normalizeEnhancedRepeater(itemsObj) {
  if (!itemsObj || typeof itemsObj !== 'object' || Array.isArray(itemsObj)) return itemsObj ?? [];
  return Object.values(itemsObj).filter(Boolean);
}

// Resolve card title dari enhanced repeater item
function resolveCardTitle(item) {
  if (!item) return '';
  // Prioritas: card_title field
  if (item.card_title !== undefined) return item.card_title;
  // Fallback: cari value pertama yang cocok pada object
  return Object.values(item).find(v => typeof v === 'string' && v.trim() !== '') ?? '';
}

// Fetch solutions page data dari WordPress
async function fetchSolutionsPage(langCode) {
  const slug = langCode === 'en' ? 'solutions-en' : 'solutions';
  const res = await fetch(`${WP_BASE}/pages?slug=${slug}&_fields=acf&t=${Date.now()}`);
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${slug}`);
  const data = await res.json();
  if (!data?.length) throw new Error(`Page "${slug}" not found in WordPress`);
  return data[0];
}

// ========== SKELETON COMPONENTS ==========
function SkeletonTabs() {
  return (
    <div className="tabs" role="tablist" aria-busy="true">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="tab-btn skeleton" style={{ width: `${60 + i * 12}px`, height: '36px', borderRadius: '6px' }} />
      ))}
    </div>
  );
}

function SkeletonGrid() {
  return (
    <div className="sol-grid" aria-busy="true">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="sol-item skeleton" style={{ height: '52px' }} />
      ))}
    </div>
  );
}

export default function Solutions() {
  const { lang } = useApp();
  const navigate  = useNavigate();
  const t = useCallback((key) => SOLUTIONS_I18N[lang]?.[key] ?? key, [lang]);
  const [activeTab, setActiveTab] = useState('banking');

  // ========== State: simpan KEDUA bahasa sekaligus ==========
  const [wpBoth, setWpBoth]   = useState({ id: null, en: null });
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  // Fetch sekali saat mount — kedua bahasa paralel
  useEffect(() => {
    let cancelled = false;
    const fetchBoth = async () => {
      try {
        setLoading(true);
        setError(null);
        const [idData, enData] = await Promise.all([
          fetchSolutionsPage('id'),
          fetchSolutionsPage('en'),
        ]);
        if (!cancelled) {
          setWpBoth({ id: idData, en: enData });
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
          console.error('[Solutions] WP fetch error:', err);
        }
      }
    };
    fetchBoth();
    // Cleanup: batalkan state update jika component unmount sebelum selesai
    return () => { cancelled = true; };
  }, []); // ← satu kali saat mount, tidak re-fetch saat toggle bahasa

  // Pilih data bahasa aktif dari cache — tanpa re-fetch
  const wpData = wpBoth[lang];
  const acf    = wpData?.acf ?? null;

  const getACF = useCallback((path) => {
    if (!acf) return null;
    return path.split('.').reduce((obj, key) => (obj && typeof obj === 'object' ? obj[key] : null), acf);
  }, [acf]);

  // Transformasi struktur ACF Enhanced Repeater → array bersih
  // Menggunakan CATEGORY_CONFIG untuk memetakan group keys ke category keys
  const categories = (() => {
    if (!acf) return null;

    return CATEGORY_CONFIG.map(({ key, groupKey }) => {
      const group = getACF(groupKey);
      if (!group) return null;

      // Extract category title dari group
      const title = group.category_title ?? '';
      if (!title) return null;

      // Normalize cards (Enhanced Repeater object → array)
      const cards = normalizeEnhancedRepeater(group.cards);

      return {
        key,
        title,
        items: cards.map(card => ({
          name: resolveCardTitle(card),
          detailSlug: card.detail_slug || ''
        })).filter(item => item.name)
      };
    }).filter(Boolean);
  })();

  const activeCategory = categories?.find(c => c.key === activeTab) ?? null;

  // ========== RENDER ==========

  if (error) {
    return (
      <section className="pad">
        <div className="wrap">
          <p style={{ color: 'var(--muted)', textAlign: 'center', paddingTop: '60px' }}>
            Gagal memuat data. Silakan refresh halaman.
          </p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="pad">
        <div className="wrap">
          <div className="sec-head">
            {loading ? (
              <>
                <div className="skeleton" style={{ height: '14px', width: '140px', marginBottom: '12px', borderRadius: '4px' }} />
                <div className="skeleton" style={{ height: '36px', width: '70%', marginBottom: '10px', borderRadius: '6px' }} />
                <div className="skeleton" style={{ height: '18px', width: '50%', borderRadius: '4px' }} />
              </>
            ) : (
              <>
                <span className="eyebrow">{getACF('section_eyebrow')}</span>
                <h1>{getACF('section_title')}</h1>
                {getACF('section_sub') && <p className="sec-sub">{getACF('section_sub')}</p>}
              </>
            )}
          </div>

          {loading ? (
            <>
              <SkeletonTabs />
              <SkeletonGrid />
            </>
          ) : (
            <>
              <div className="tabs" role="tablist">
                {categories?.map(cat => (
                  <button
                    key={cat.key}
                    className={`tab-btn${activeTab === cat.key ? ' active' : ''}`}
                    role="tab"
                    aria-selected={activeTab === cat.key}
                    onClick={() => setActiveTab(cat.key)}
                  >
                    {cat.title}
                  </button>
                ))}
              </div>

              <div className="sol-grid">
                {activeCategory?.items?.map((item, i) => {
                  const hasDetail = item.detailSlug && item.detailSlug.trim() !== '';
                  const content = (
                    <>
                      <span className="idx">{String(i + 1).padStart(2, '0')}</span>
                      <span>{item.name}</span>
                      {hasDetail && (
                        <svg style={{ marginLeft: 'auto', width: '14px', height: '14px', color: 'var(--muted)', flexShrink: 0 }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                      )}
                    </>
                  );
                  
                  if (hasDetail) {
                    return (
                      <div
                        key={item.name || i}
                        className="sol-item"
                        role="button"
                        tabIndex={0}
                        onClick={() => navigate(`/solutions/${item.detailSlug}`)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            navigate(`/solutions/${item.detailSlug}`);
                          }
                        }}
                      >
                        {content}
                      </div>
                    );
                  }
                  
                  return (
                    <div key={item.name || i} className="sol-item" style={{ cursor: 'default' }}>
                      {content}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="pad bg-alt">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">{t('servicemgmt_eyebrow')}</span>
            <h2>{t('servicemgmt_title')}</h2>
          </div>
          <div className="svc-strip">
            {SERVICE_MGMT.map(s => (
              <span key={s} className="svc-pill">{s}</span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
