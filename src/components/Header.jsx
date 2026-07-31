import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { COMMON_I18N } from '../data/i18n';

function FlagId() {
  return (
    <svg className="flag-id" viewBox="0 0 24 24" aria-hidden="true">
      <clipPath id="flagClipId"><circle cx="12" cy="12" r="10"/></clipPath>
      <g clipPath="url(#flagClipId)">
        <rect x="0" y="0" width="24" height="12" fill="#CE1126"/>
        <rect x="0" y="12" width="24" height="12" fill="#FFFFFF"/>
      </g>
    </svg>
  );
}

function FlagEn() {
  return (
    <svg className="flag-en" viewBox="0 0 24 24" aria-hidden="true">
      <clipPath id="flagClipEn"><circle cx="12" cy="12" r="10"/></clipPath>
      <g clipPath="url(#flagClipEn)">
        <rect x="0" y="0" width="24" height="24" fill="#0A3161"/>
        <g stroke="#FFFFFF" strokeWidth="2.6"><path d="M2 2L22 22M22 2L2 22"/></g>
        <g stroke="#B31942" strokeWidth="1.3"><path d="M2 2L22 22M22 2L2 22"/></g>
        <g stroke="#FFFFFF" strokeWidth="2.2"><path d="M12 0V24M0 12H24"/></g>
        <g stroke="#B31942" strokeWidth="1.1"><path d="M12 0V24M0 12H24"/></g>
      </g>
    </svg>
  );
}

export default function Header() {
  const { lang, theme, toggleTheme, toggleLang } = useApp();
  const t = (key) => COMMON_I18N[lang][key] || key;
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const path = location.pathname;

  const toggleMenu = () => {
    setMenuOpen(open => {
      document.body.classList.toggle('menu-open', !open);
      return !open;
    });
  };
  const closeMenu = () => {
    setMenuOpen(false);
    document.body.classList.remove('menu-open');
  };

  const isActive = (href) => {
    if (href === '/' && path === '/') return true;
    if (href !== '/' && path.startsWith(href)) return true;
    return false;
  };

  return (
    <>
      <header>
        <div className="wrap nav">
          <Link to="/" className="logo">
            <img 
              src="/assets/lifetech_images-removebg-preview.png" 
              alt="Lifetech Logo"
              style={{ 
                height: '32px', 
                width: 'auto',
                display: 'block'
              }}
            />
          </Link>
          <nav className="nav-quick" aria-label="Quick navigation">
            <Link to="/solutions" aria-current={isActive('/solutions') ? 'page' : undefined}>{t('nav_solutions')}</Link>
            <a href="https://beet-enterprise.beetpos.com/beetpos" target="_blank" rel="noopener">{t('nav_beetpos')}</a>
            <a href="https://beetix.id/" target="_blank" rel="noopener">{t('nav_beettix')}</a>
            <Link to="/contact" className="filled-green">{t('nav_contactus')}</Link>
          </nav>
          <div className="nav-tools">
            <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle dark mode">
              {theme === 'dark' ? (
                <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M21 12.8A9 9 0 1111.2 3 7 7 0 0021 12.8z"/></svg>
              ) : (
                <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
              )}
            </button>
            <button className="icon-btn" onClick={toggleLang} aria-label="Switch language">
              {lang === 'id' ? <FlagId /> : <FlagEn />}
            </button>
            <button
              className={`burger${menuOpen ? ' open' : ''}`}
              onClick={toggleMenu}
              aria-label="Menu"
              aria-expanded={menuOpen}
            >
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      <div className={`nav-overlay${menuOpen ? ' open' : ''}`} id="navOverlay">
        <nav
          className="wrap"
          aria-label="Main navigation"
        >
          {[
            { to: '/',         label: t('nav_home'),    active: isActive('/') && path === '/' },
            { to: '/about',    label: t('nav_about'),   active: isActive('/about') },
            { to: '/insights', label: t('nav_blog'),    active: isActive('/insights') },
            { to: '/career',   label: t('nav_career'),  active: isActive('/career') },
            { to: '/contact',  label: t('nav_contact'), active: isActive('/contact') },
          ].map(({ to, label, active }) => (
            <Link
              key={to}
              to={to}
              onClick={closeMenu}
              className={active ? 'active' : ''}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div
          className="overlay-foot"
        >
          <div>
            <span>hello@lifetech.co.id</span>
            <a href="https://wa.me/6285133834350">+62 851 3383 4350</a>
          </div>
        </div>
      </div>
    </>
  );
}
