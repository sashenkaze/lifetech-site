import { useApp } from '../context/AppContext';
import { ABOUT_I18N } from '../data/i18n';
import { INDUSTRIES, UNITS } from '../data/about';

export default function About() {
  const { lang } = useApp();
  const t = (key) => ABOUT_I18N[lang]?.[key] ?? key;

  return (
    <section className="pad">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">{t('about_eyebrow')}</span>
          <h1>{t('about_title')}</h1>
        </div>

        <div className="about-top">
          <p className="copy">{t('about_copy')}</p>
          <div className="stat-row">
            <div>
              <span className="stat-num">50+</span>
              <span className="stat-label">{t('stat1_label')}</span>
            </div>
            <div>
              <span className="stat-num">8</span>
              <span className="stat-label">{t('stat2_label')}</span>
            </div>
          </div>
        </div>

        <div className="vm-grid">
          <div className="vm-card">
            <span className="eyebrow">{t('vision_label')}</span>
            <h2 style={{fontSize:'16px', fontWeight:500, marginTop:'12px'}}>{t('vision_text')}</h2>
          </div>
          <div className="vm-card">
            <span className="eyebrow">{t('mission_label')}</span>
            <ul>
              <li>{t('mission_b1')}</li>
              <li>{t('mission_b2')}</li>
            </ul>
          </div>
        </div>

        <span className="chip-label">{t('industries_label')}</span>
        <div className="chips">
          {INDUSTRIES.map(item => (
            <span key={item} className="chip">{item}</span>
          ))}
        </div>

        <span className="chip-label" id="units" style={{marginTop:'36px', display:'block', scrollMarginTop:'100px'}}>
          {t('units_label')}
        </span>
        <div className="units-grid">
          {UNITS.map(unit => (
            <div key={unit.name} className="unit-card">
              <h3>{unit.name}</h3>
              <span>{lang === 'id' ? unit.id : unit.en}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
