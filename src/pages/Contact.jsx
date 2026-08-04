import { useState, useEffect, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { CONTACT_I18N } from '../data/i18n';

// ========== WORDPRESS API INTEGRATION ==========
// Endpoint: GET /wp-json/wp/v2/pages?slug=contact   (Bahasa Indonesia)
//           GET /wp-json/wp/v2/pages?slug=contact-en (Bahasa Inggris)
//
// ACF Field Group: "Contact Fields"
// Fields:
//   contact_eyebrow   (Text)
//   contact_title     (Text)
//   contact_sub       (Text)
//   contact_address   (Text Area)
//   contact_email     (Text)
//   contact_phone     (Text)
//   contact_web       (Text)
//   form_note         (Text)  ← teks keterangan di bawah tombol kirim
//
// Contact form labels (hardcoded, tidak perlu CMS):
//   Nama Lengkap, Perusahaan, Email, Telepon, Pesan, Kirim Pesan

// const WP_BASE = 'http://localhost/wordpress/wp-json/wp/v2';
const WP_BASE = import.meta.env.VITE_WP_BASE;
const RECIPIENT_EMAIL = 'sashenkaosazee@gmail.com';
const STORAGE_KEY = 'lt-contact-form';

async function fetchContactPage(langCode) {
  const slug = langCode === 'en' ? 'contact-en' : 'contact';
  const res = await fetch(`${WP_BASE}/pages?slug=${slug}&_fields=acf&t=${Date.now()}`);
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${slug}`);
  const data = await res.json();
  if (!data?.length) throw new Error(`Page "${slug}" not found`);
  return data[0];
}

export default function Contact() {
  const { lang } = useApp();
  const t = useCallback((key) => CONTACT_I18N[lang]?.[key] ?? key, [lang]);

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
          fetchContactPage('id'),
          fetchContactPage('en'),
        ]);
        if (!cancelled) {
          setWpBoth({ id: idData, en: enData });
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
          console.error('[Contact] WP fetch error:', err);
        }
      }
    };
    fetchBoth();
    return () => { cancelled = true; };
  }, []);

  const acf = wpBoth[lang]?.acf ?? null;
  const getACF = useCallback((key) => acf?.[key] ?? null, [acf]);

  // ========== Form State - persisted to sessionStorage ==========
  const [form, setForm] = useState(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : { name: '', company: '', email: '', phone: '', message: '' };
    } catch {
      return { name: '', company: '', email: '', phone: '', message: '' };
    }
  });

  // Simpan ke sessionStorage setiap kali form berubah
  useEffect(() => {
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(form)); } catch {}
  }, [form]);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // ========== mailto submit ==========
  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `[Lifetech Contact] Pesan dari ${form.name}${form.company ? ` — ${form.company}` : ''}`
    );
    const body = encodeURIComponent(
      `Nama: ${form.name}\n` +
      `Perusahaan: ${form.company}\n` +
      `Email: ${form.email}\n` +
      `Telepon: ${form.phone}\n\n` +
      `Pesan:\n${form.message}`
    );

    // Buka mail client dengan form data sudah terisi
    window.location.href = `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
  };

  // ========== Skeleton helper ==========
  const Sk = ({ w = '100%', h = '18px', mb = '0', r = '4px' }) => (
    <div className="skeleton" style={{ width: w, height: h, marginBottom: mb, borderRadius: r }} />
  );

  return (
    <section className="pad">
      <div className="wrap contact-grid">

        {/* LEFT — CMS Content */}
        <div>
          {loading ? (
            <>
              <Sk w="80px" h="13px" mb="14px" />
              <Sk w="75%" h="38px" mb="12px" r="6px" />
              <Sk w="55%" h="16px" mb="32px" />
              {[...Array(4)].map((_, i) => (
                <div key={i} style={{ display: 'flex', gap: '12px', marginBottom: '20px', alignItems: 'flex-start' }}>
                  <Sk w="22px" h="22px" r="4px" />
                  <div style={{ flex: 1 }}>
                    <Sk w="60px" h="13px" mb="6px" />
                    <Sk w="80%" h="14px" />
                  </div>
                </div>
              ))}
            </>
          ) : (
            <>
              <span className="eyebrow">{getACF('contact_eyebrow')}</span>
              <h1 style={{ marginTop: '14px', fontSize: 'clamp(28px,3.6vw,40px)' }}>
                {getACF('contact_title')}
              </h1>
              <p className="sec-sub">{getACF('contact_sub')}</p>

              <div className="info-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <div>
                  <b>{t('contact_office_label')}</b>
                  <span>{getACF('contact_address')}</span>
                </div>
              </div>

              <div className="info-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 4h16v16H4zM4 4l8 8 8-8"/></svg>
                <div>
                  <b>{t('contact_email_label')}</b>
                  <span>{getACF('contact_email')}</span>
                </div>
              </div>

              <div className="info-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.68 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.32 1.85.55 2.81.68A2 2 0 0122 16.92z"/></svg>
                <div>
                  <b>{t('contact_phone_label')}</b>
                  <span>{getACF('contact_phone')}</span>
                </div>
              </div>

              <div className="info-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>
                <div>
                  <b>{t('contact_web_label')}</b>
                  <span>{getACF('contact_web')}</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* RIGHT — Contact Form (hardcoded, hanya form_note dari CMS) */}
        <form className="rfp" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="field">
              <label htmlFor="name">{t('form_name')}</label>
              <input
                type="text" id="name" name="name" required
                value={form.name} onChange={handleChange}
                autoComplete="name"
              />
            </div>
            <div className="field">
              <label htmlFor="company">{t('form_company')}</label>
              <input
                type="text" id="company" name="company" required
                value={form.company} onChange={handleChange}
                autoComplete="organization"
              />
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="email">{t('form_email')}</label>
              <input
                type="email" id="email" name="email" required
                value={form.email} onChange={handleChange}
                autoComplete="email"
              />
            </div>
            <div className="field">
              <label htmlFor="phone">{t('form_phone')}</label>
              <input
                type="tel" id="phone" name="phone"
                value={form.phone} onChange={handleChange}
                autoComplete="tel"
              />
            </div>
          </div>
          <div className="field full">
            <label htmlFor="message">{t('form_message')}</label>
            <textarea
              id="message" name="message" rows="4"
              value={form.message} onChange={handleChange}
            />
          </div>
          <button type="submit" className="btn btn-primary mt-10">
            <span>{t('form_submit')}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </button>
          {/* form_note: dari CMS */}
          <p style={{ color: 'var(--muted)', textAlign: 'center', fontSize: '12px', marginTop: '12px' }}>
            {getACF('form_note')}
          </p>
        </form>

      </div>
    </section>
  );
}
