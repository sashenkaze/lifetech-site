import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { SOLUTIONS_I18N } from '../data/i18n';
import { SOLUTIONS, SERVICE_MGMT } from '../data/solutions';

// TODO: When migrating to WordPress, fetch solutions list from WP REST API instead of local data.

function toSlug(name) {
  return name
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}

export default function Solutions() {
  const { lang } = useApp();
  const navigate = useNavigate();
  const t = (key) => SOLUTIONS_I18N[lang]?.[key] ?? key;
  const [activeTab, setActiveTab] = useState('banking');

  const activeCategory = SOLUTIONS.find(c => c.key === activeTab);

  return (
    <>
      <section className="pad">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">{t('solutions_eyebrow')}</span>
            <h1>{t('solutions_title')}</h1>
            <p className="sec-sub">{t('solutions_sub')}</p>
          </div>
          <div className="tabs" role="tablist">
            {SOLUTIONS.map(cat => (
              <button
                key={cat.key}
                className={`tab-btn${activeTab === cat.key ? ' active' : ''}`}
                role="tab"
                aria-selected={activeTab === cat.key}
                onClick={() => setActiveTab(cat.key)}
              >
                {lang === 'id' ? cat.id : cat.en}
              </button>
            ))}
          </div>
          <div className="sol-grid">
            {activeCategory?.items.map((item, i) => (
              <div
                key={item.name}
                className="sol-item"
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/solutions/${toSlug(item.name)}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/solutions/${toSlug(item.name)}`);
                  }
                }}
              >
                <span className="idx">{String(i + 1).padStart(2, '0')}</span>
                <span>{item.name}</span>
                <svg style={{ marginLeft: 'auto', width: '14px', height: '14px', color: 'var(--muted)', flexShrink: 0 }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </div>
            ))}
          </div>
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
