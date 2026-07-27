import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CONTACT_I18N } from '../data/i18n';

export default function Contact() {
  const { lang } = useApp();
  const t = (key) => CONTACT_I18N[lang]?.[key] ?? key;
  const [formNote, setFormNote] = useState('');
  const [noteColor, setNoteColor] = useState('var(--muted)');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormNote(lang === 'id'
      ? 'Terima kasih — pesan Anda telah dicatat pada tampilan demo ini.'
      : 'Thanks — your message has been captured in this demo view.');
    setNoteColor('var(--green)');
  };

  return (
    <section className="pad">
      <div className="wrap contact-grid">
        <div>
          <span className="eyebrow">{t('contact_eyebrow')}</span>
          <h1 style={{marginTop:'14px', fontSize:'clamp(28px,3.6vw,40px)'}}>{t('contact_title')}</h1>
          <p className="sec-sub">{t('contact_sub')}</p>

          <div className="info-row">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <div>
              <b>{t('contact_office_label')}</b>
              <span>Foodcity No.58, Green Lake City, Duri Kosambi, Kec. Cengkareng, Jakarta Barat 11750</span>
            </div>
          </div>
          <div className="info-row">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 4h16v16H4zM4 4l8 8 8-8"/></svg>
            <div>
              <b>{t('contact_email_label')}</b>
              <span>hello@lifetech.co.id</span>
            </div>
          </div>
          <div className="info-row">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.68 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.32 1.85.55 2.81.68A2 2 0 0122 16.92z"/></svg>
            <div>
              <b>{t('contact_phone_label')}</b>
              <span>+62 851 3383 4350</span>
            </div>
          </div>
          <div className="info-row">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>
            <div>
              <b>{t('contact_web_label')}</b>
              <span>www.lifetech.co.id</span>
            </div>
          </div>
        </div>

        <form className="rfp" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="field">
              <label htmlFor="name">{t('form_name')}</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="field">
              <label htmlFor="company">{t('form_company')}</label>
              <input type="text" id="company" name="company" required />
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="email">{t('form_email')}</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="field">
              <label htmlFor="phone">{t('form_phone')}</label>
              <input type="tel" id="phone" name="phone" />
            </div>
          </div>
          <div className="field full">
            <label htmlFor="message">{t('form_message')}</label>
            <textarea id="message" name="message" rows="4"></textarea>
          </div>
          <button type="submit" className="btn btn-primary">
            <span>{t('form_submit')}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </button>
          <p id="formNote" style={{color: noteColor, textAlign:'center', fontSize:'12px', marginTop:'12px'}}>
            {formNote || t('form_note')}
          </p>
        </form>
      </div>
    </section>
  );
}
