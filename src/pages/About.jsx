import { useState, useEffect, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { ABOUT_I18N } from '../data/i18n';

const WP_BASE = 'http://localhost/wordpress/wp-json/wp/v2';

async function fetchAboutPage(langCode) {
  const slug = langCode === 'en' ? 'about-en' : 'about';
  const res = await fetch(`${WP_BASE}/pages?slug=${slug}&_fields=acf`);
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${slug}`);
  const data = await res.json();
  if (!data?.length) throw new Error(`Page "${slug}" not found`);
  return data[0];
}

export default function About() {
  const { lang } = useApp();
  const t = useCallback((key) => ABOUT_I18N[lang]?.[key] ?? key, [lang]);

  // ========== WordPress CMS State ==========
  const [wpBoth, setWpBoth]   = useState({ id: null, en: null });
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  // Parse repeater fields from ACF
  const parseIndustries = (acfData) => {
    if (!acfData?.industries) return [];
    return acfData.industries
      .map(item => item?.industry_name)
      .filter(Boolean);
  };

  const parseUnits = (acfData) => {
    if (!acfData?.units) return [];
    return acfData.units.map(item => ({
      name: item?.unit_name || '',
      desc: item?.unit_desc || ''
    }));
  };

  useEffect(() => {
    let cancelled = false;
    const fetchBoth = async () => {
      try {
        setLoading(true);
        setError(null);
        const [idData, enData] = await Promise.all([
          fetchAboutPage('id'),
          fetchAboutPage('en'),
        ]);
        if (!cancelled) {
          setWpBoth({ id: idData, en: enData });
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
          console.error('[About] WP fetch error:', err);
        }
      }
    };
    fetchBoth();
    return () => { cancelled = true; };
  }, []);

  const acf = wpBoth[lang]?.acf ?? null;
  const getACF = useCallback((key) => {
    if (!acf) return null;
    const parts = key.split('.');
    let result = acf;
    for (const part of parts) {
      if (result == null) return null;
      result = result[part];
    }
    return result ?? null;
  }, [acf]);

  // Debug console
  useEffect(() => {
    if (acf) {
      console.log('[About] ACF Data:', acf);
      console.log('[About] Statistics:', acf?.statistics);
      console.log('[About] stat1_label:', getACF('statistics.stat1_label'));
      console.log('[About] stat1_value:', getACF('statistics.stat1_value'));
      console.log('[About] stat2_label:', getACF('statistics.stat2_label'));
      console.log('[About] stat2_value:', getACF('statistics.stat2_value'));
      console.log('[About] industries_label:', getACF('industries_label'));
      console.log('[About] industries:', getACF('industries'));
      if (acf?.industries) console.log('[About] industries[0]:', acf.industries[0]);
      console.log('[About] units_label:', getACF('units_label'));
      console.log('[About] units:', getACF('units'));
      if (acf?.units) {
        console.log('[About] units[0]:', acf.units[0]);
        console.log('[About] units map:', acf.units.map(u => ({ name: u.unit_name, desc: u.unit_desc })));
      }
    }
  }, [acf, getACF]);

  // ========== Static icon renderer (hardcoded) ==========
  const renderUnitIcon = (name) => {
    switch (name) {
      case 'System Integrator':
        return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>;
      case 'Research & Development':
        return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 3h12M12 3v12M9 12h6M5 21h14a2 2 0 002-2V9a2 2 0 00-2-2h-3V3H8v4H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>;
      case 'Education & Academy Bootcamp':
        return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>;
      case 'Robotics Department':
        return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="6" y="8" width="12" height="10" rx="2"/><circle cx="9.5" cy="13" r="1"/><circle cx="14.5" cy="13" r="1"/><path d="M12 8V5M9 5h6"/></svg>;
      case 'ImagineSee Digital Agency':
        return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/></svg>;
      case 'IT General Solutions Industry':
        return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>;
      case 'BeetPOS':
        return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="2" y="7" width="20" height="13" rx="2"/><path d="M16 3h-8v4h8z"/></svg>;
      case 'BeetTIX':
        return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 8a2 2 0 100 4v4a2 2 0 002 2h12a2 2 0 002-2v-4a2 2 0 100-4V6a2 2 0 00-2 2z"/><path d="M9 4v16" strokeDasharray="2 2"/></svg>;
      default:
        return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
    }
  };

  // ========== Skeleton helper ==========
  const Sk = ({ w = '100%', h = '18px', mb = '0', r = '4px' }) => (
    <div className="skeleton" style={{ width: w, height: h, marginBottom: mb, borderRadius: r }} />
  );

  return (
    <section className="pad">
      <div className="wrap">
        <div className="sec-head">
          {loading ? (
            <>
              <Sk w="80px" h="13px" mb="14px" />
              <Sk w="70%" h="40px" mb="0" r="6px" />
            </>
          ) : (
            <>
              <span className="eyebrow">{getACF('about_eyebrow')}</span>
              <h1>{getACF('about_title')}</h1>
            </>
          )}
        </div>

        <div className="about-top">
          {loading ? (
            <>
              <Sk w="90%" h="30px" mb="20px" />
              <div style={{ display: 'flex', gap: '32px' }}>
                <div><Sk w="50px" h="40px" mb="8px" r="8px" /><Sk w="120px" h="13px" /></div>
                <div><Sk w="50px" h="40px" mb="8px" r="8px" /><Sk w="120px" h="13px" /></div>
              </div>
            </>
          ) : (
            <>
              <p className="copy">{getACF('about_copy')}</p>
              <div className="stat-row">
                <div>
                  <span className="stat-num">{getACF('statistics.stat1_value')}</span>
                  <span className="stat-label">{getACF('statistics.stat1_label')}</span>
                </div>
                <div>
                  <span className="stat-num">{getACF('statistics.stat2_value')}</span>
                  <span className="stat-label">{getACF('statistics.stat2_label')}</span>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="vm-grid">
          <div className="vm-card">
            <span className="eyebrow">{getACF('vision_label')}</span>
            <h2 style={{fontSize:'16px', fontWeight:500, marginTop:'12px'}}>{getACF('vision_text')}</h2>
          </div>
          <div className="vm-card">
            <span className="eyebrow">{getACF('mission_label')}</span>
            <ul>
              {getACF('mission_b1') && <li>{getACF('mission_b1')}</li>}
              {getACF('mission_b2') && <li>{getACF('mission_b2')}</li>}
            </ul>
          </div>
        </div>

        <span className="chip-label">{getACF('industries_label')}</span>
        <div className="chips">
          {loading
            ? [...Array(5)].map((_, i) => <span key={i} className="chip skeleton" style={{ width: '100px', height: '24px' }} />)
            : parseIndustries(acf).map((item, idx) => (
                <span key={idx} className="chip">{item}</span>
              ))
          }
        </div>

        <span className="chip-label" id="units" style={{marginTop:'36px', display:'block', scrollMarginTop:'100px'}}>
          {getACF('units_label')}
        </span>
        <div className="units-grid">
          {loading
            ? [...Array(8)].map((_, i) => <div key={i} className="unit-card skeleton" style={{ height: '80px' }} />)
            : parseUnits(acf).map((unit, idx) => {
                console.log(`[About] Unit ${idx}:`, unit);
                const unitDesc = unit.desc || '';
                
                return (
                  <div key={idx} className="unit-card">
                    <span className="qicon">
                      {renderUnitIcon(unit.name)}
                    </span>
                    <div>
                      <h3>{unit.name}</h3>
                      <span>{unitDesc}</span>
                    </div>
                  </div>
                );
              })
          }
        </div>
      </div>
    </section>
  );
}
