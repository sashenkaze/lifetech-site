import { useApp } from '../context/AppContext';
import { INSIGHTS_I18N } from '../data/i18n';

export default function Insights() {
  const { lang } = useApp();
  const t = (key) => INSIGHTS_I18N[lang]?.[key] ?? key;

  return (
    <section className="pad">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">{t('insights_eyebrow')}</span>
          <h1>{t('insights_title')}</h1>
        </div>
        <div className="insight-grid">
          <div className="insight-card">
            <span className="insight-badge">{t('insights_badge')}</span>
            <h2>{t('insight1_title')}</h2>
          </div>
          <div className="insight-card">
            <span className="insight-badge">{t('insights_badge')}</span>
            <h2>{t('insight2_title')}</h2>
          </div>
          <div className="insight-card">
            <span className="insight-badge">{t('insights_badge')}</span>
            <h2>{t('insight3_title')}</h2>
          </div>
        </div>
      </div>
    </section>
  );
}
