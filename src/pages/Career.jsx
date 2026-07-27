import { useApp } from '../context/AppContext';
import { CAREER_I18N } from '../data/i18n';
import { CAREER_ROLES } from '../data/about';

export default function Career() {
  const { lang } = useApp();
  const t = (key) => CAREER_I18N[lang]?.[key] ?? key;

  return (
    <section className="pad">
      <div className="wrap career-grid">
        <div>
          <span className="eyebrow">{t('career_eyebrow')}</span>
          <h1 style={{marginTop:'14px', fontSize:'clamp(28px,3.6vw,44px)'}}>{t('career_title')}</h1>
          <p className="sec-sub" style={{marginTop:'14px'}}>{t('career_sub')}</p>
          <a href="mailto:hello@lifetech.co.id" className="btn btn-ghost" style={{marginTop:'26px'}}>
            {t('career_cta')}
          </a>
        </div>
        <div className="chips">
          {CAREER_ROLES.map(role => (
            <span key={role} className="chip">{role}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
