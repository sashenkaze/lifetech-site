import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { SOLUTIONS_I18N } from '../data/i18n';
import { SOLUTIONS, SERVICE_MGMT } from '../data/solutions';

function Modal({ open, category, item, lang, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (open) {
      document.body.classList.add('menu-open');
      closeRef.current?.focus();
    } else {
      document.body.classList.remove('menu-open');
    }
  }, [open]);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape' && open) onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!item) return null;

  return (
    <div
      className={`modal-backdrop${open ? ' open' : ''}`}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      aria-hidden={!open}
    >
      <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <button className="modal-close" ref={closeRef} onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
        <span className="eyebrow modal-eyebrow">{lang === 'id' ? category?.id : category?.en}</span>
        <h3 id="modalTitle" className="modal-title">{item.name}</h3>
        <p className="modal-desc">{lang === 'id' ? item.id : item.en}</p>
      </div>
    </div>
  );
}

export default function Solutions() {
  const { lang } = useApp();
  const t = (key) => SOLUTIONS_I18N[lang]?.[key] ?? key;
  const [activeTab, setActiveTab] = useState('banking');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalItem, setModalItem] = useState(null);
  const [modalCategory, setModalCategory] = useState(null);

  const activeCategory = SOLUTIONS.find(c => c.key === activeTab);

  const openModal = (category, item) => {
    setModalCategory(category);
    setModalItem(item);
    setModalOpen(true);
  };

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
                onClick={() => openModal(activeCategory, item)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(activeCategory, item); } }}
              >
                <span className="idx">{String(i + 1).padStart(2, '0')}</span>
                <span>{item.name}</span>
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

      <Modal
        open={modalOpen}
        category={modalCategory}
        item={modalItem}
        lang={lang}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
