import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { COMMON_I18N } from '../data/i18n';

export default function Footer() {
  const { lang, theme } = useApp();
  const t = (key) => COMMON_I18N[lang][key] || key;

  return (
    <footer>
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <Link to="/" className="logo">
            <img 
              src='/assets/ltb-logo-white.png' 
              alt="Lifetech Logo"
              style={{ height: '38px', width: 'auto', display: 'block' }}
            />
          </Link>
          <p>{t('footer_tag')}</p>
        </div>
        <div>
          <h4>{t('footer_nav_label')}</h4>
          <ul>
            <li><Link to="/">{t('nav_home')}</Link></li>
            <li><Link to="/about">{t('nav_about')}</Link></li>
            <li><Link to="/solutions">{t('nav_solutions')}</Link></li>
            <li><Link to="/beetpos">{t('nav_beetpos')}</Link></li>
            <li><Link to="/contact">{t('nav_contact')}</Link></li>
          </ul>
        </div>
        <div>
          <h4>{t('footer_connect_label')}</h4>
          <ul>
            <li><a href="mailto:lifetechid@gmail.com">Email</a></li>
            <li><a href="https://wa.me/6285133834350" target='_blank'>WhatsApp</a></li>
            <li><Link to="/contact">{t('nav_contactus')}</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap foot-bottom">
        <span>{t('footer_copyright')}</span>
        <span>Jakarta, Indonesia</span>
      </div>
    </footer>
  );
}
