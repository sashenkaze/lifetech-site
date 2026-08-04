import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { BEETPOS_I18N } from '../data/i18n';

export default function BeetPOS() {
  const { lang } = useApp();
  const t = (key) => BEETPOS_I18N[lang]?.[key] ?? key;

  return (
    <section className="beetpos-hero">
      <div className="wrap beet-grid">
        <div>
          <span className="beet-badge">{t('beetpos_badge')}</span>
          <h1>{t('beetpos_title')}</h1>
          <p className="lead">{t('beetpos_sub')}</p>
          <ul className="beet-list">
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>
              <span>{t('beetpos_point1')}</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>
              <span>{t('beetpos_point2')}</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>
              <span>{t('beetpos_point3')}</span>
            </li>
          </ul>
          <div className="beet-ctas">
            <a href="https://beet-enterprise.beetpos.com/registration" target="_blank" rel="noopener" className="btn btn-blue">
              <span>{t('beetpos_login')}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </a>
            <Link to="/contact" className="btn btn-invert">{t('beetpos_cta')}</Link>
          </div>
        </div>
        <div className="beet-visual">
          <div className="top">
            <span>BEETPOS · TERMINAL 01</span>
            <span>● ONLINE</span>
          </div>
          <div className="receipt">
            <div className="row"><span>Kopi Susu</span><span>Rp 22.000</span></div>
            <div className="row"><span>Roti Bakar</span><span>Rp 18.000</span></div>
            <div className="row"><span>Es Teh</span><span>Rp 8.000</span></div>
            <div className="row total"><span>Total</span><span>Rp 48.000</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
